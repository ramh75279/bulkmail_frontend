import axios from "axios";
import { useState } from 'react';
import './App.css';
import * as XLSX from "xlsx"

function App() {
  const [msg, setmsg] = useState("")
  const [status, setstatus] = useState(false)
  const [emailList, setemailList] = useState([])

  function handelmsg(event) {
    setmsg(event.target.value)
  }
  function handelfile(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {
      const data = e.target.result;

      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      const dataRows = XLSX.utils.sheet_to_json(worksheet, { header: "A" });
      const totalemail = dataRows.map((item) => item.A).filter(Boolean);

      console.log(totalemail);
      setemailList(totalemail);
    }

    reader.readAsArrayBuffer(file);
  }
  function send() {
    setstatus(true)
    axios.post("https://bulkmail-backend-vdkn.onrender.com/sendmail", { msg: msg , emailList:emailList})
      .then(function (data) {
        if (data.data === true) {
          alert("email sent successfully ")
          setstatus(false)
        }
        else {
          alert("Failed")
        }
      })
  }
  return (
    <div>
      <div className='bg-blue-950 text-white text-center'>
        <h1 className='text-2xl font-medium px-5'>BulkMail</h1>
      </div>

      <div className='bg-blue-800 text-white text-center'>
        <h1 className='font-medium px-5'>We Can Help Your Business With Sending Mulltiple Email At Once</h1>
      </div>
      <div className='bg-blue-600 text-white text-center'>
        <h1 className='font-medium px-5'>Drag and Drop</h1>
      </div>
      <div className='bg-blue-400 flex flex-col items-center text-black px-5 py-3'>
        <textarea onChange={handelmsg} value={msg} className='w-[80%] h-32 py-2 outline-none px-2 border border-black rounded-md' placeholder='enter the email text...'></textarea>
        <div>
          <input type='file' onChange={handelfile} className='border-4 border-dashed py-4 px-4 mt-5 mb-5 '></input>

        </div>
        <p>total email in the file : {emailList.length}</p>
        <button onClick={send} className='mt-2 bg-blue-950 py-2  px-2 text-white font-medium rounded-md w-fit'>{status ? "sending..." : "send"}</button>
      </div>
      <div className='bg-blue-300 text-white text-center p-8'>

      </div>
      <div className='bg-blue-200 text-white text-center p-8'>

      </div>

    </div>
  );
}

export default App;
