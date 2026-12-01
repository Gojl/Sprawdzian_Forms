import type {GuestProps} from './App'

function GuestItem({id, name, email, phone, ticketType}: GuestProps){
  const [first, last] = name.split(" ")

    return(<>
                <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                    {first.at(0)}{last.at(0)}
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                       {name}
                      </div>
                      <div className="small text-secondary">
                        {email}
                      </div>
                      <div className="small text-secondary">
                        {phone}
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-success">
                        {ticketType}
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>
              </>)
}

export default GuestItem;