import React from 'react'
import Card from '../components/Card'
import { PiStudentFill } from "react-icons/pi";
import { FaChalkboardTeacher } from "react-icons/fa";
import { MdOutlineNoteAlt } from "react-icons/md";
import { IoSchool } from "react-icons/io5";
import { BiSolidSchool } from "react-icons/bi";
import { TbPlaneDeparture } from "react-icons/tb";
import { FaUserGroup } from "react-icons/fa6";
import { MdOutlineEventNote } from "react-icons/md";
import { FaCalendarCheck } from "react-icons/fa6";
import { RxDashboard } from "react-icons/rx";
import { FaFolder } from "react-icons/fa";
import { BiSolidError } from "react-icons/bi";
import { LiaCertificateSolid } from "react-icons/lia";

export default function CartHome() {
    return (
        <div>
            <div className="p-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    <div className='bg-blue-400 rounded-2xl text-center'><Card title="STUDEDTS" value="120" icons={<PiStudentFill className='text-3xl text-white'/>}/></div>
                    <div className='bg-green-700 rounded-2xl text-center'><Card title="TECTHER" value="40" icons={<FaChalkboardTeacher className='text-3xl text-white'/>} /></div>
                    <div className='bg-purple-600 rounded-2xl text-center'><Card title="TEST" value="320" icons={<MdOutlineNoteAlt className='text-3xl text-white'/>} /></div>
                    <div className='bg-orange-300 rounded-2xl text-center'> <Card title="TRINNING" value="+12%" icons={<IoSchool className='text-3xl text-white' />} /></div>
                    <div className='bg-sky-300 rounded-2xl text-center'><Card title="COURES" value="+12%" /></div>
                    <div className='bg-fuchsia-800 rounded-2xl text-center'><Card title="SCHOOLS" value="+12%" icons={<BiSolidSchool className='text-3xl text-white'/>} /></div>
                    <div className='bg-gray-700 text-gray-300 rounded-2xl text-center'>  <Card title="DEPARTMENTS" value="+12%" icons={<TbPlaneDeparture className='text-3xl text-white'/>}/></div>
                    <div className='bg-red-700 rounded-2xl text-center'> <Card title="EMPLOYEE" value="+12%" icons={<FaUserGroup className='text-3xl text-white'/>} /></div>
                    <div className='bg-fuchsia-400 rounded-2xl text-center'> <Card title="SEMESTER" value="+12%" icons={<MdOutlineEventNote className='text-3xl text-white'/>} /></div>
                    <div className='bg-sky-600 rounded-2xl text-center'> <Card title="ACADEMIC YEAR" value="+12%" icons={<FaCalendarCheck className='text-3xl text-white'/>} /></div>
                    <div className='bg-purple-800 rounded-2xl text-center'><Card title="SECTIONS" value="+12%" icons={<RxDashboard className='text-3xl text-white'/>} /></div>
                    <div className='bg-amber-400 rounded-2xl text-center'> <Card title="GROUPS" value="+12%"icons={<FaFolder className='text-3xl text-white'/>} /></div>
                    <div className='bg-amber-600 rounded-2xl text-center'><Card title="INCIDNTS" value="+12%" icons={<BiSolidError className='text-3xl text-white'/>} /></div>
                    <div className='bg-green-900 rounded-2xl text-center text-gray-300'> <Card title="CRRTIFICATIONS" value="+12%" icons={<LiaCertificateSolid className='text-3xl text-gray-300 '/>} /></div>
                </div>
            </div>
        </div>
    )
}
