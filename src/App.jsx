import { useState } from "react"


function App() {
  const [value, updateval] = useState({ name: "", email: "", age: "" })
  const [data, updateData] = useState([])

  function add() {
    if (value.name == "" || value.email == "" || value.age == "") {
      alert('Please fill all fields')
      return;
    }
    updateData([...data, value])
    updateval({ name: "", email: "", age: "" })
  }

  function capitalize(input) {
    let value = input.target.value.toLowerCase();
    input.target.value = value.replace(/\b\w/g, char => char.toUpperCase());
  }


  return (
    <div className="container">
      <div className="form-container">
        <h1 className="title">User Management</h1>
        
        <div className="input-group">
          <input 
            type="text" 
            placeholder="Name" onInput={capitalize}
            className="input-field"
            onChange={(e) => updateval({ ...value, name: e.target.value })} 
            value={value.name} 
          />
          <input 
            type="email" 
            placeholder="Email" 
            className="input-field"
            onChange={(e) => updateval({ ...value, email: e.target.value })} 
            value={value.email} 
          />
          <input 
            type="number" 
            placeholder="Age" 
            className="input-field"
            onChange={(e) => updateval({ ...value, age: e.target.value })} 
            value={value.age} 
          />
        </div>

        <button onClick={add} className="add-button">
          Add User
        </button>
      </div>

      <div className="list-container">
        <h2 className="subtitle">Users ({data.length})</h2>
        {data.length === 0 ? (
          <p className="empty-message">No users added yet</p>
        ) : (
          data.map((item, i) => (
            <div key={i} className="user-card">
              <div className="card-header">
                <h3 className="card-title">{item.name}</h3>
                <span className="age-badge">{item.age} years</span>
              </div>
              <p className="email"><strong>Email:</strong> {item.email}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default App