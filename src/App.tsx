import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InteractiveMap } from './components/InteractiveMap';
import { StandCatalog } from './components/StandCatalog';
import { LocationSection } from './components/LocationSection';
import { RoiCalculator } from './components/RoiCalculator';
import { StandDetailModal } from './components/StandDetailModal';
import { ReservationFormModal } from './components/ReservationFormModal';
import { AdminControls } from './components/AdminControls';
import { Footer } from './components/Footer';

import { INITIAL_STANDS } from './data/standsData';
import { Stand, StandStatus, ReservationData } from './types';

export default function App() {
  const [stands, setStands] = useState<Stand[]>(INITIAL_STANDS);
  const [activeSection, setActiveSection] = useState<string>('inicio');
  
  // Modal states
  const [selectedStandModal, setSelectedStandModal] = useState<Stand | null>(null);
  const [isReserveFormOpen, setIsReserveFormOpen] = useState<boolean>(false);
  const [standForReserveForm, setStandForReserveForm] = useState<Stand | null>(null);

  // Reservation log state
  const [reservations, setReservations] = useState<ReservationData[]>([]);

  // Derived counts
  const availableCount = useMemo(() => {
    return stands.filter((s) => s.status === 'available').length;
  }, [stands]);

  const availableStandsList = useMemo(() => {
    return stands.filter((s) => s.status === 'available');
  }, [stands]);

  // Handlers
  const handleSelectStand = (stand: Stand) => {
    setSelectedStandModal(stand);
  };

  const handleOpenQuickReserve = () => {
    setStandForReserveForm(availableStandsList[0] || null);
    setIsReserveFormOpen(true);
  };

  const handleOpenReserveWithStand = (stand: Stand) => {
    setStandForReserveForm(stand);
    setIsReserveFormOpen(true);
  };

  const handleNewReservationSubmitted = (reservation: ReservationData) => {
    setReservations((prev) => [reservation, ...prev]);

    // Automatically mark the reserved stand status to 'reserved'
    setStands((prevStands) =>
      prevStands.map((s) =>
        s.id === reservation.standId ? { ...s, status: 'reserved' as StandStatus } : s
      )
    );
  };

  const handleUpdateStandStatus = (standId: string, newStatus: StandStatus) => {
    setStands((prevStands) =>
      prevStands.map((s) => (s.id === standId ? { ...s, status: newStatus } : s))
    );
  };

  const handleResetStands = () => {
    setStands(INITIAL_STANDS);
    setReservations([]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Header */}
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenQuickReserve={handleOpenQuickReserve}
        availableCount={availableCount}
      />

      {/* Main Content Sections */}
      <main className="flex-1 space-y-0">
        <Hero
          onNavigateToMap={() => {
            setActiveSection('plano');
            document.getElementById('plano')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onNavigateToCatalog={() => {
            setActiveSection('catalogo');
            document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenQuickReserve={handleOpenQuickReserve}
          availableCount={availableCount}
        />

        <InteractiveMap
          stands={stands}
          onSelectStand={handleSelectStand}
          onOpenReserveWithStand={handleOpenReserveWithStand}
        />

        <StandCatalog
          stands={stands}
          onSelectStand={handleSelectStand}
          onOpenReserveWithStand={handleOpenReserveWithStand}
        />

        <LocationSection />

        <RoiCalculator />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Overlays */}
      <StandDetailModal
        stand={selectedStandModal}
        onClose={() => setSelectedStandModal(null)}
        onOpenReserveForm={handleOpenReserveWithStand}
      />

      <ReservationFormModal
        isOpen={isReserveFormOpen}
        onClose={() => setIsReserveFormOpen(false)}
        selectedStand={standForReserveForm}
        availableStands={availableStandsList}
        onSubmitReservation={handleNewReservationSubmitted}
      />

      {/* Floating Manager / Admin Control Panel */}
      <AdminControls
        stands={stands}
        onUpdateStandStatus={handleUpdateStandStatus}
        reservations={reservations}
        onResetStands={handleResetStands}
      />
    </div>
  );
}
