import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { Calendar, Clock, User, Video, Phone, MessageSquare } from 'lucide-react';

const BookCounseling = ({ user, onLogout }) => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [appointmentType, setAppointmentType] = useState('video');

  const doctors = [
    {
      id: 1,
      name: 'Dr. Priya Sharma',
      specialization: 'Clinical Psychologist',
      experience: '8 years',
      rating: 4.8,
      languages: ['Hindi', 'English'],
      image: '/api/placeholder/64/64'
    },
    {
      id: 2,
      name: 'Dr. Rajesh Kumar',
      specialization: 'Psychiatrist',
      experience: '12 years',
      rating: 4.9,
      languages: ['Hindi', 'English', 'Punjabi'],
      image: '/api/placeholder/64/64'
    },
    {
      id: 3,
      name: 'Dr. Anjali Verma',
      specialization: 'Counseling Psychologist',
      experience: '6 years',
      rating: 4.7,
      languages: ['Hindi', 'English', 'Bengali'],
      image: '/api/placeholder/64/64'
    }
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const appointmentTypes = [
    { id: 'video', label: 'Video Call', icon: Video, description: 'Face-to-face consultation' },
    { id: 'phone', label: 'Phone Call', icon: Phone, description: 'Voice-only consultation' },
    { id: 'chat', label: 'Text Chat', icon: MessageSquare, description: 'Text-based consultation' }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar user={user} onLogout={onLogout} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Book Counseling Session</h1>
              <p className="text-gray-600">
                Schedule a consultation with our professional mental health specialists
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Doctor Selection */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Choose Your Counselor</h2>
                  
                  <div className="space-y-4">
                    {doctors.map((doctor) => (
                      <div
                        key={doctor.id}
                        onClick={() => setSelectedDoctor(doctor)}
                        className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                          selectedDoctor?.id === doctor.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="h-8 w-8 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">{doctor.name}</h3>
                            <p className="text-blue-600 font-medium">{doctor.specialization}</p>
                            <p className="text-gray-600 text-sm">Experience: {doctor.experience}</p>
                            <div className="flex items-center space-x-4 mt-2">
                              <div className="flex items-center space-x-1">
                                <span className="text-yellow-500">★</span>
                                <span className="text-gray-700 text-sm">{doctor.rating}</span>
                              </div>
                              <div className="text-gray-500 text-sm">
                                Languages: {doctor.languages.join(', ')}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedDoctor && (
                  <>
                    {/* Appointment Type */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                      <h2 className="text-xl font-semibold text-gray-900 mb-6">Consultation Type</h2>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {appointmentTypes.map((type) => {
                          const IconComponent = type.icon;
                          return (
                            <button
                              key={type.id}
                              onClick={() => setAppointmentType(type.id)}
                              className={`p-4 border rounded-lg text-center transition-colors ${
                                appointmentType === type.id
                                  ? 'border-blue-500 bg-blue-50'
                                  : 'border-gray-200 hover:bg-gray-50'
                              }`}
                            >
                              <IconComponent className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                              <h3 className="font-medium text-gray-900">{type.label}</h3>
                              <p className="text-gray-600 text-sm">{type.description}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Date & Time Selection */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                      <h2 className="text-xl font-semibold text-gray-900 mb-6">Select Date & Time</h2>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="font-medium text-gray-900 mb-3">Available Dates</h3>
                          <div className="grid grid-cols-2 gap-2">
                            {['Today', 'Tomorrow', 'Jan 23', 'Jan 24', 'Jan 25', 'Jan 26'].map((date) => (
                              <button
                                key={date}
                                className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-center"
                              >
                                {date}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="font-medium text-gray-900 mb-3">Available Times</h3>
                          <div className="grid grid-cols-2 gap-2">
                            {timeSlots.map((slot) => (
                              <button
                                key={slot}
                                onClick={() => setSelectedSlot(slot)}
                                className={`p-3 border rounded-lg text-center transition-colors ${
                                  selectedSlot === slot
                                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                                    : 'border-gray-200 hover:bg-gray-50'
                                }`}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Booking Summary */}
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Booking Summary</h2>
                  
                  {selectedDoctor ? (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium text-gray-900">{selectedDoctor.name}</h3>
                        <p className="text-blue-600">{selectedDoctor.specialization}</p>
                      </div>

                      {appointmentType && (
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-600">Type:</span>
                          <span className="font-medium">
                            {appointmentTypes.find(t => t.id === appointmentType)?.label}
                          </span>
                        </div>
                      )}

                      {selectedSlot && (
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">Time:</span>
                          <span className="font-medium">{selectedSlot}</span>
                        </div>
                      )}

                      <div className="border-t border-gray-200 pt-4">
                        <div className="flex justify-between items-center mb-4">
                          <span className="font-medium">Session Fee:</span>
                          <span className="font-bold text-green-600">FREE</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">
                          First consultation is complimentary for all students
                        </p>
                      </div>

                      <button
                        disabled={!selectedSlot}
                        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                      >
                        Confirm Booking
                      </button>
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center">Select a counselor to continue</p>
                  )}
                </div>

                {/* Emergency Support */}
                <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                  <h3 className="font-semibold text-red-800 mb-2">Crisis Support</h3>
                  <p className="text-red-700 text-sm mb-4">
                    If you're experiencing a mental health crisis, immediate help is available 24/7.
                  </p>
                  <button className="w-full bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 font-medium">
                    Get Emergency Help
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BookCounseling;