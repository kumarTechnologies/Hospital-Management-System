'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { CalendarCheck, Plus, Clock, CheckCircle, X } from 'lucide-react';

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // New Appointment Modal
  const [showModal, setShowModal] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('10:30 AM');
  const [reason, setReason] = useState('Routine Checkup');

  const fetchAppts = () => {
    setLoading(true);
    Promise.all([
      fetch('/api/appointments').then((r) => r.json()),
      fetch('/api/patients').then((r) => r.json()),
    ]).then(([appData, patData]) => {
      setAppointments(appData.appointments || []);
      setDoctors(appData.doctors || []);
      setPatients(patData.patients || []);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchAppts();
  }, []);

  const handleCreateAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const doc = doctors.find((d) => d.id === selectedDoctorId);
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientId: selectedPatientId,
          doctorId: selectedDoctorId,
          departmentId: doc?.departmentId,
          date,
          timeSlot,
          reason,
        }),
      });
      if (res.ok) {
        setShowModal(false);
        fetchAppts();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
              <CalendarCheck className="w-5 h-5 text-emerald-500" />
              Internal Doctor Appointments & Scheduling Queue
            </h1>
            <p className="text-xs text-muted-foreground">
              Internal hospital staff booking portal for scheduling patient OPD appointments with attending doctors.
            </p>
          </div>
          <button
            onClick={() => {
              if (patients.length > 0) setSelectedPatientId(patients[0].id);
              if (doctors.length > 0) setSelectedDoctorId(doctors[0].id);
              setShowModal(true);
            }}
            className="bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition"
          >
            <Plus className="w-4 h-4" /> Book Internal Appointment
          </button>
        </div>

        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border font-bold text-xs">
            Scheduled Appointments ({appointments.length})
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Token #</th>
                  <th className="py-3 px-4">Patient (UHID)</th>
                  <th className="py-3 px-4">Doctor & Department</th>
                  <th className="py-3 px-4">Date & Time Slot</th>
                  <th className="py-3 px-4">Reason for Visit</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {appointments.map((a) => (
                  <tr key={a.id} className="hover:bg-muted/40 transition">
                    <td className="py-3 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">#{a.tokenNo}</td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-foreground">{a.patient?.name}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{a.patient?.uhid}</div>
                    </td>
                    <td className="py-3 px-4 text-foreground font-medium">{a.doctor?.user?.name}</td>
                    <td className="py-3 px-4 text-muted-foreground font-mono">
                      {new Date(a.date).toLocaleDateString()} @ {a.timeSlot}
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{a.reason}</td>
                    <td className="py-3 px-4">
                      <span className="bg-emerald-500/15 text-emerald-600 font-bold px-2 py-0.5 rounded text-[10px]">{a.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Booking Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-base font-bold text-foreground">Schedule Internal Appointment</h3>
                <button onClick={() => setShowModal(false)} className="text-muted-foreground"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreateAppointment} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Select Patient *</label>
                  <select
                    value={selectedPatientId}
                    onChange={(e) => setSelectedPatientId(e.target.value)}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  >
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>{p.name} ({p.uhid})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-muted-foreground mb-1">Attending Doctor *</label>
                  <select
                    value={selectedDoctorId}
                    onChange={(e) => setSelectedDoctorId(e.target.value)}
                    className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                  >
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>{d.user?.name} ({d.department?.name})</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Date *</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1">Time Slot *</label>
                    <input
                      type="text"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      placeholder="10:30 AM"
                      className="w-full bg-muted/60 border border-input p-2 rounded-xl"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-border">
                  <button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl font-semibold">
                    Schedule Appointment
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
