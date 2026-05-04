import { mockSchedules, mockCourses, mockTeachers } from '../data/mockData'
import { CalendarDays, Clock, MapPin, User, AlertCircle } from 'lucide-react'

export default function Schedule() {
  const getCourseName = (id) => {
    const c = mockCourses.find(co => co.id === id)
    return c ? c.name : id
  }

  const getTeacherName = (id) => {
    const t = mockTeachers.find(te => te.id === id)
    return t ? `${t.firstName} ${t.lastName}` : id
  }

  const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
  const timeSlots = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00']

  const getScheduleForSlot = (day, startTime) => {
    return mockSchedules.filter(s => s.day === day && s.startTime === startTime)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Emplois du Temps</h1>
          <p className="text-gray-500 mt-1">Planification des cours et gestion des conflits</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <CalendarDays className="w-4 h-4" />
          Ajouter un créneau
        </button>
      </div>

      {/* Vue liste */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Vue Liste</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Jour</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Horaire</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Cours</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Enseignant</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Salle</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Groupe</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Type</th>
              </tr>
            </thead>
            <tbody>
              {mockSchedules.map((s, idx) => (
                <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{s.day}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {s.startTime} - {s.endTime}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{getCourseName(s.courseId)}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {getTeacherName(s.teacherId)}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {s.room}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">{s.group}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      s.type === 'Cours' ? 'bg-blue-100 text-blue-700' :
                      s.type === 'TD' ? 'bg-green-100 text-green-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {s.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vue calendrier simplifiée */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Vue Calendrier Hebdomadaire</h3>
          <div className="flex items-center gap-2 text-sm text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg">
            <AlertCircle className="w-4 h-4" />
            Aucun conflit détecté
          </div>
        </div>
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-7 gap-1">
              <div className="p-2 text-xs font-semibold text-gray-400 text-center">Heure</div>
              {days.map(day => (
                <div key={day} className="p-2 text-xs font-semibold text-gray-700 text-center bg-gray-50 rounded-t-lg">
                  {day}
                </div>
              ))}
              {timeSlots.map(time => (
                <>
                  <div key={`time-${time}`} className="p-2 text-xs text-gray-500 text-center border-t border-gray-100">
                    {time}
                  </div>
                  {days.map(day => {
                    const sessions = getScheduleForSlot(day, time)
                    return (
                      <div key={`${day}-${time}`} className="p-1 min-h-[60px] border-t border-gray-100">
                        {sessions.map((s, i) => (
                          <div key={i} className={`p-1.5 rounded-lg text-xs mb-1 ${
                            s.type === 'Cours' ? 'bg-blue-50 border border-blue-200 text-blue-800' :
                            s.type === 'TD' ? 'bg-green-50 border border-green-200 text-green-800' :
                            'bg-purple-50 border border-purple-200 text-purple-800'
                          }`}>
                            <p className="font-semibold truncate">{getCourseName(s.courseId)}</p>
                            <p className="text-[10px] opacity-75">{s.room}</p>
                          </div>
                        ))}
                      </div>
                    )
                  })}
                </>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
