import { useState, useEffect } from 'react';
import { getStudents, deleteStudent } from '../api';

function StudentList(props) {
  // props.onEdit   = function to call when Edit button is clicked
  // props.refresh  = a number that changes when we need to reload the list

  // State: array of students fetched from API
  const [students, setStudents] = useState([]);

  // This function calls our API and saves the students into state
  async function fetchStudents() {
    const response = await getStudents();
    console.log(response.data);
    // DRF may wrap data in { results: [...] } due to pagination
    if (response.data.results) {
      setStudents(response.data.results);
    } else {
      setStudents(response.data);
    }
  }

  // useEffect runs fetchStudents when the component loads
  // and also when props.refresh changes (after add/edit/delete)
  useEffect(function () {
    fetchStudents();
  }, [props.refresh]);

  // Delete a student after confirmation
  async function handleDelete(id) {
    const confirmed = window.confirm('Are you sure you want to delete this student?');
    if (!confirmed) {
      return;
    }
    await deleteStudent(id);
    fetchStudents(); // reload the list after deleting
  }

  return (
    <div>
      <h4>📋 Student List</h4>

      <table className="table table-hover">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Roll No</th>
            <th>Email</th>
            <th>Classroom</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(function (student) {
            return (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.roll_number}</td>
                <td>{student.email}</td>
                <td>{student.classroom_name || student.classroom}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={function () { props.onEdit(student); }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={function () { handleDelete(student.id); }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
