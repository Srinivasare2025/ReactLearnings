import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

const element =(
  <table>
    <tr>
      <th>Name</th>
    </tr>
    <tr>
      <td>John</td>
    </tr>
    <tr>
      <td>Elsa</td>
    </tr>
  </table>
)

ReactDOM.createRoot(document.getElementById('root')).render(
  /*
  <React.StrictMode>
    <App />
  </React.StrictMode>
  
 <h1>Hello, React!</h1>*/
 element



)
