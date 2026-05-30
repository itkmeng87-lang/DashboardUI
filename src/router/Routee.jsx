import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from '../pages/Dashboard'
import CalendarPage from '../pages/CalendarPage'
import DataChart from '../pages/DataChart'
import Notifications from '../pages/Notications'
import ReportsUI from '../pages/ReportsUI'
import PerformanceDashboard from '../pages/PerformanceDashboard'
import Course from '../pages/Course'

export default function Routee() {
  return (
    <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/calendar" element={<CalendarPage/>} />
        <Route path="/chart" element={<DataChart/>}/>
        <Route path='/notifications' element={<Notifications/>}/>
        <Route path='/reports' element={<ReportsUI/>}/>
        <Route path='/performance' element={<PerformanceDashboard/>}/>
        <Route path='/course' element={<Course/>}/>
      </Routes>
  )
}
