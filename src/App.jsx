import { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

function App() {
  // refresh: a counter that increases every time we add/edit/delete a student
  // This tells StudentList to reload data from the server
  const [refresh, setRefresh] = useState(0);

  // editingStudent: holds the student object when editing, null when adding new
  const [editingStudent, setEditingStudent] = useState(null);

  // Called after a student is saved (created or updated)
  function handleSaved() {
    setRefresh(refresh + 1);   // increase counter → triggers list reload
    setEditingStudent(null);   // go back to "add" mode
  }

  // Called when Cancel button is clicked in the form
  function handleCancel() {
    setEditingStudent(null);   // go back to "add" mode
  }

  // Called when Edit button is clicked in the list
  function handleEdit(student) {
    setEditingStudent(student); // pass the student to the form for editing
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">🎓 School Management</h2>

      {/* Student Form: Add or Edit */}
      <StudentForm
        editingStudent={editingStudent}
        onSaved={handleSaved}
        onCancel={handleCancel}
      />

      {/* Student List: shows all students */}
      <StudentList
        refresh={refresh}
        onEdit={handleEdit}
      />
    </div>
  );
}

export default App;
