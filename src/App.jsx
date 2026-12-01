import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import AboutExperience from './components/AboutExperience';
import ProductsMenu from './components/ProductsMenu';
import ReviewsAccolades from './components/ReviewsAccolades';
import Footer from './components/Footer';
import DishDetailModal from './components/DishDetailModal';
import ReservationDrawer from './components/ReservationDrawer';
import { DISHES } from './data/dishes';

export default function App() {
  const [activeDish, setActiveDish] = useState(DISHES[0]);
  const [modalDish, setModalDish] = useState(null);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [reservationDish, setReservationDish] = useState(null);

  const handleOpenReservation = (dish = null) => {
    setReservationDish(dish || activeDish);
    setIsReservationOpen(true);
  };

  const handleOpenDishModal = (dish) => {
    setModalDish(dish);
  };

  return (
    <div className="relative min-h-screen bg-[#121417] text-[#EDE8DF] selection:bg-amber-400/20 selection:text-amber-200">
      
      {/* Navbar with brand seal and controls */}
      <Navbar 
        onOpenReservation={handleOpenReservation}
        activeDish={activeDish}
      />

      {/* Main Hero Section with 3D Rotating Wooden Wheel */}
      <main>
        <HeroCarousel 
          onSelectDish={handleOpenDishModal}
          onOpenReservation={handleOpenReservation}
        />

        {/* The Philosophy & Master Broth */}
        <AboutExperience 
          onOpenReservation={handleOpenReservation}
        />

        {/* Signature Products / Menu Showcase */}
        <ProductsMenu 
          onSelectDish={handleOpenDishModal}
          onOpenReservation={handleOpenReservation}
        />

        {/* Accolades & World Reviews */}
        <ReviewsAccolades />
      </main>

      {/* Footer */}
      <Footer 
        onOpenReservation={handleOpenReservation}
      />

      {/* Tasting Story & Details Modal */}
      <DishDetailModal 
        dish={modalDish}
        onClose={() => setModalDish(null)}
        onOpenReservation={handleOpenReservation}
      />

      {/* Interactive Reservation Drawer */}
      <ReservationDrawer 
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        preselectedDish={reservationDish}
      />

    </div>
  );
}
