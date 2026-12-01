import {useState} from 'react'
import type {GuestProps} from './App'

interface FormProps{
    onSubmit: (data: GuestProps) => void;
}

function Form({onSubmit}: FormProps){

  function handleChange(event){
    const name = event.target.name;
    const value = event.target.value;

    setDataForm(prev => ({
    ...prev,
    [name]: value})
  )
}




const [dataForm, setDataForm] = useState<GuestProps>({
    id: 0,
    name: "",
    email: "",
    phone: "",
    ticketType: ""
})



return(
    <>

              <form 
              
              onSubmit={(e) => {
                e.preventDefault();
                onSubmit={dataForm}
            }}>

                <div className="mb-3">
                  <label className="form-label">
                    Imię i nazwisko
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Jan Kowalski"
                    id="name"
                    name="name"
                    onChange={handleChange}
                  />
                  {/* <div className="invalid-feedback">
                    Podaj poprawne imię i nazwisko.
                  </div> */}
                </div>

                  <div className="mb-3">
                  <label className="form-label">
                    Adres e-mail
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="example@example.com"
                    id="email"
                    name="email"
                    onChange={handleChange}
                  />
                </div>

                  <div className="mb-3">
                  <label className="form-label">
                    Numer telefonu
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="123456798"
                    id="phoneNo"
                    name="phoneNo"
                    onChange={handleChange}
                  />
                </div>

                 <div className="mb-3">
                  <label className="form-label">
                    Rodzaj biletu
                  </label>
                  <select
                    className="form-control"
                    id="ticketType"
                    name="ticketType"
                    onChange={handleChange}
                  >
                    <option value="Standard">Standard</option>
                    <option value="Student">Student</option>
                    <option value="VIP">VIP</option>
                    <option value="Premium">Premium</option>
                    <option value="Standard">Speaker</option>
                    </select>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Dodaj uczestnika
                </button>

              </form>

          </>)
}
export default Form;