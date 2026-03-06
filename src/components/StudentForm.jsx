import { useState, useEffect } from 'react';
import { createStudent, updateStudent } from '../api';

function StudentForm(props) {
  // props.editingStudent = the student object to edit (null means "add new")
  // props.onSaved        = function to call after saving (refreshes the list)
  // props.onCancel       = function to call when Cancel is clicked

  // State: the form fields
  const [name, setName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [email, setEmail] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [classroom, setClassroom] = useState('');

  // Are we editing an existing student or adding a new one?
  let isEditing = false;
  if (props.editingStudent !== null) {
    isEditing = true;
  }

  // When editingStudent changes, fill the form with that student's data
  useEffect(function () {
    if (props.editingStudent) {
      // Fill form with student data for editing
      setName(props.editingStudent.name || '');
      setRollNumber(props.editingStudent.roll_number || '');
      setEmail(props.editingStudent.email || '');
      setDateOfBirth(props.editingStudent.date_of_birth || '');
      setClassroom(props.editingStudent.classroom || '');
    } else {
      // Clear form for adding new student
      setName('');
      setRollNumber('');
      setEmail('');
      setDateOfBirth('');
      setClassroom('');
    }
  }, [props.editingStudent]);

  // Handle form submit
  async function handleSubmit(event) {
    event.preventDefault(); // prevent page reload

    // Build the data object to send to the API
    const studentData = {
      name: name,
      roll_number: rollNumber,
      email: email,
      date_of_birth: dateOfBirth,
      classroom: classroom ? Number(classroom) : null,
    };

    if (isEditing) {
      // Update existing student
      await updateStudent(props.editingStudent.id, studentData);
    } else {
      // Create new student
      await createStudent(studentData);
    }

    // Clear the form
    setName('');
    setRollNumber('');
    setEmail('');
    setDateOfBirth('');
    setClassroom('');

    // Tell the parent component to refresh the student list
    props.onSaved();
  }

  return (
    <form onSubmit={handleSubmit} className="card mb-4">
      {/* Card Header */}
      <div className="card-header bg-primary text-white">
        {isEditing ? 'Edit Student' : 'Add Student'}
        {isEditing && (
          <button
            type="button"
            className="btn btn-sm btn-light float-end"
            onClick={props.onCancel}
          >
            Cancel
          </button>
        )}
      </div>

      {/* Card Body - Form Fields */}
      <div className="card-body row g-3">
        <div className="col-md-6">
          <label className="form-label">Name</label>
          <input
            className="form-control"
            type="text"
            value={name}
            onChange={function (e) { setName(e.target.value); }}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Roll Number</label>
          <input
            className="form-control"
            type="text"
            value={rollNumber}
            onChange={function (e) { setRollNumber(e.target.value); }}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Email</label>
          <input
            className="form-control"
            type="email"
            value={email}
            onChange={function (e) { setEmail(e.target.value); }}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Date of Birth</label>
          <input
            className="form-control"
            type="date"
            value={dateOfBirth}
            onChange={function (e) { setDateOfBirth(e.target.value); }}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Classroom ID</label>
          <input
            className="form-control"
            type="number"
            value={classroom}
            onChange={function (e) { setClassroom(e.target.value); }}
          />
        </div>

        <div className="col-12 text-end">
          <button className="btn btn-success" type="submit">
            {isEditing ? 'Update' : 'Add'}
          </button>
        </div>
      </div>
    </form>
  );
}

export default StudentForm;
