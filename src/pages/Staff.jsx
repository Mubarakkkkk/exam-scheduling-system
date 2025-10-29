import React from 'react'

import { Link, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { PlusIcon, Calendar, ArrowBigRightIcon } from "lucide-react";

import rawData from '../components/ui/utils';
import { version } from 'react';

export const Staff = () => {

  const [lecturerName, setlecturerName] = useState('');
  const [showRecord, setShowRecord] = useState(false);
  const [getScheduleExam, setGetScheduleExam] = useState([]);
  const [examDetails, setExamDetails] = useState({
    course_title: '',
    course_code: '',
    class_level: '',
    department: '',
    exam_date: '',
    venue: '',
    duration: '',
    start_time: '',
    lecturer: '',
    additional_notes: '',
  });

  const handleChangeOfLecturerName = (evt) => {
    setlecturerName(evt.target.value);
  }
  // Load data from localStorage on component mount
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('schedule_exam')) ?? [];
    setGetScheduleExam(data);
  }, []);

  // Update examDetails when hiddenVal changes
  useEffect(() => {
    if (lecturerName && getScheduleExam.length > 0) {
      const selectedExam = getScheduleExam.find(item => item.lecturer === lecturerName);
      if (selectedExam) {
        setExamDetails({
          course_title: selectedExam.course_title || '',
          course_code: selectedExam.course_code || '',
          class_level: selectedExam.class_level || '',
          department: selectedExam.department || '',
          exam_date: selectedExam.exam_date || '',
          venue: selectedExam.venue || '',
          duration: selectedExam.duration || '',
          start_time: selectedExam.start_time || '',
          lecturer: selectedExam.lecturer || '',
          additional_notes: selectedExam.additional_notes || '',
        });
        setShowRecord(true); // Open modal when an exam is selected
      }
      else {
        setShowRecord(false)
      }
    }
      
  }, [lecturerName, getScheduleExam]);

  return (
    <div className = "staff">
      <header className = "header">
        <div className = "header__title">
            <Calendar />
            <h3 className = "header__name">Exam Scheduling System</h3>
        </div>

        <div className = "header__nav">
            {/* <button type = "button" className = "header__btn" onClick = { () => setModal( (bool) => !bool ) }>
              <span className = "header__plus-icon"><PlusIcon /></span>
              Schedule Exam  
            </button> */}
            <Link to = "/" className = "header__logout" title = "Log Out" >
              <span className = "header__arrow-icon"><ArrowBigRightIcon /></span>
            </Link>
        </div>
      </header>

      <div >
        <div className = "staff__by-2">
          <form action="" className = "staff__form">
            <h3 className = "staff__h3">Staff Supervision's Name Selection</h3>
            <div className = "staff__details">
              <label className = "staff__label">Staff Name</label>
              <select className = "staff__select" name="" id="" value = {lecturerName} onChange={handleChangeOfLecturerName}>
              
                {
                  rawData.length > 0 &&
                  rawData[0].lecturer.map( (lec) => (
                    <option className = "staff__option" key = {lec.value} value = {lec.value}>{lec.label}</option>
                  ) )
                }
              </select>
            </div>
          </form>
          {/* Show the shedule of when a particular supervisor is to supervised that shedudled exam */}
          <div className = "staff__supervision-record">
            {
              showRecord && 
              (
                <div className = "staff__table">
                  <h3 className = "staff__name">{lecturerName}, assigned to supervise this exam</h3>
                  <div className = "staff__row staff__row--head">
                    <strong>Course Title</strong>
                    <strong>Course Code</strong>
                    <strong>Level</strong>
                    <strong>Department</strong>
                    <strong>Date</strong>
                    <strong>Venue</strong>
                    <strong>Duration</strong>
                    <strong>Time</strong>
                  </div>
                  <div className = "staff__row staff__row--data">
                    <span>{examDetails.course_title}</span>
                    <span>{examDetails.course_code}</span>
                    <span>{examDetails.class_level}</span>
                    <span>{examDetails.department}</span>
                    <span>{examDetails.exam_date}</span>
                    <span>{examDetails.venue}</span>
                    <span>{examDetails.duration}</span>
                    <span>{examDetails.start_time}</span>
                  </div>
                </div>
              )
            }
          </div>
        </div>
      </div>
    </div>
  )
}
