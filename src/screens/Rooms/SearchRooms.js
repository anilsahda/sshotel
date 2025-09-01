import { useState } from 'react';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { Link } from 'react-router-dom'

import card1 from '../../imgs/card1.jpg';
import card2 from '../../imgs/card2.jpg';
import card3 from '../../imgs/card3.jpg';
import card4 from '../../imgs/card4.jpg';
import card5 from '../../imgs/card5.jpg';
import card6 from '../../imgs/card6.jpg';
import card7 from '../../imgs/card7.jpg';
import card8 from '../../imgs/card8.jpg';
import card9 from '../../imgs/card9.jpg';
import card10 from '../../imgs/card10.jpg';
import card11 from '../../imgs/card11.jpg';
import card12 from '../../imgs/card12.jpg';
import card13 from '../../imgs/card13.jpg';
import card14 from '../../imgs/card14.jpg';
import card15 from '../../imgs/card15.jpg';

const rooms = [{value:'all',label:'all'},{value:'single',label:'single'},{value:'double',label:'double '},{value:'family',label:'family'},{value:'presidential',label: 'presidential'}];
const price = [{value:'any',label:'any'},{value:'1000-1500',label:'1000-1500'},{value:'2000-2500',label:'2000-2500'},{value:'3000-3500',label: '3000-3500'},{value:'4000-4500',label:'4000-4500'}];

const SearchRooms = () => {
    const [roomType, setRoomType] = useState('all');
    const [roomPrice, setRoomPrice] = useState('any');
    const [typeofRoom, setTypeofRoom] = useState();

    const handleRoomChange = (event) => { 
        setRoomType(event.target.value);
    };

    const handlePriceChange = (event) => { 
        setRoomPrice(event.target.value);
    };

    return (
        <div>
            <div class="container">
                <center>
                   <h1 className='featured-heading'>Search Rooms</h1>
                </center>
                <center>
                    <div class="dropdown">
                        <TextField className="search-room-input" id="outlined-select-currency" select label="Room Type" value={roomType} onChange={handleRoomChange}>
                            {rooms.map((option) => (
                                <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
                            ))}
                        </TextField>
                        <TextField className="search-room-input" id="outlined-select-currency" select label="Room Price" value={roomPrice} onChange={handlePriceChange}>
                            {price.map((option) => (
                                <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
                            ))}
                        </TextField>
                    </div>
                </center>
                <div className='myCards'>{
                    (() => {
                        if (roomType == "all" && (roomPrice == "any" || roomPrice == "1000-1500" || roomPrice == "2000-2500" || roomPrice == "3000-3500" || roomPrice == "4000-4500"))
                            return <>
                                <div className="card " onMouseEnter={() => setTypeofRoom("single")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon"><img src={card1} /></div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Single Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}><p>Click to book your room of your own choice </p></Link>
                                        </div>
                                    </div>
                                </div>

                                <div class="card " onMouseEnter={() => setTypeofRoom("double")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon"><img src={card2} /></div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Double Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}><p>Click to book your room of your own choice </p></Link>
                                        </div>
                                    </div>
                                </div>

                                <div class="card" onMouseEnter={() => setTypeofRoom("presidential")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon"><img src={card3} /></div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Presedential Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}><p>Click to book your room of your own choice </p></Link>
                                        </div>
                                    </div>
                                </div>

                                <div className="card " onMouseEnter={() => setTypeofRoom("family")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon"><img src={card4} /></div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Family Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}><p>Click to book your room of your own choice </p></Link>
                                        </div>
                                    </div>
                                </div>

                                <div class="card " onMouseEnter={() => setTypeofRoom("family")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon"><img src={card5} /></div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Family Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}><p>Click to book your room of your own choice </p></Link>
                                        </div>
                                    </div>
                                </div>

                                <div class="card " onMouseEnter={() => setTypeofRoom("presidential")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon"><img src={card6} /></div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Presedential Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}>
                                                <p>Click to book your room of your own choice </p>
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <div class="card " onMouseEnter={() => setTypeofRoom("presidential")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon"><img src={card7} /></div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Presedential Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}>
                                                <p>Click to book your room of your own choice </p>
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <div class="card " onMouseEnter={() => setTypeofRoom("single")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon"><img src={card8} /></div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Single Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}>
                                                <p>Click to book your room of your own choice </p>
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <div class="card " onMouseEnter={() => setTypeofRoom("doubble")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon"><img src={card9} /></div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Double Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}>
                                                <p>Click to book your room of your own choice </p>
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <div class="card " onMouseEnter={() => setTypeofRoom("double")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon"><img src={card10} /></div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Double Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}>
                                                <p>Click to book your room of your own choice </p>
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <div class="card " onMouseEnter={() => setTypeofRoom("presidential")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon"><img src={card11} /></div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Presedential Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}>
                                                <p>Click to book your room of your own choice </p>
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <div class="card " onMouseEnter={() => setTypeofRoom("family")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon">
                                                <img src={card12} />
                                            </div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Family Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}>
                                                <p>Click to book your room of your own choice </p>
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <div class="card " onMouseEnter={() => setTypeofRoom("family")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon">
                                                <img src={card13} />
                                           </div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Family Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}>
                                                <p>Click to book your room of your own choice </p>
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <div class="card " onMouseEnter={() => setTypeofRoom("single")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon">
                                                <img src={card14} />
                                            </div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Single Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}>
                                                <p>Click to book your room of your own choice </p>
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <div class="card " onMouseEnter={() => setTypeofRoom("single")}>
                                    <div class="slide slide1">
                                        <div class="content">
                                            <div class="icon">
                                                <img src={card15} />
                                            </div>
                                        </div>
                                    </div>
                                    <div class="slide slide2">
                                        <div class="content">
                                            <h3>Single Room</h3>
                                            <Link to={`/singleRoom/${typeofRoom}`}>
                                                <p>Click to book your room of your own choice </p>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </>
                        else if (roomType == "single" && (roomPrice == "1000-1500" || roomPrice == "any"))
                            return <><div className="card ">
                                <div class="slide slide1">
                                    <div class="content">
                                        <div class="icon">
                                            <img src={card1} />
                                        </div>
                                    </div>
                                </div>
                                <div class="slide slide2">
                                    <div class="content">
                                        <h3>Single Room</h3>
                                        <Link to={`/singleRoom/${roomType}`}>
                                            <p>Click to book your room of your own choice </p>
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <div class="card ">
                                <div class="slide slide1">
                                    <div class="content">
                                        <div class="icon">
                                            <img src={card8} />
                                        </div>
                                    </div>
                                </div>
                                <div class="slide slide2">
                                    <div class="content">
                                        <h3>Single Room</h3>
                                        <Link to={`/singleRoom/${roomType}`}>
                                        <p>Click to book your room of your own choice </p>
                                    </Link>
                                    </div>
                                </div>
                            </div>

                            <div class="card ">
                                <div class="slide slide1">
                                    <div class="content">
                                        <div class="icon">
                                            <img src={card14} />
                                        </div>
                                    </div>
                                </div>
                                <div class="slide slide2">
                                    <div class="content">
                                        <h3>Single Room</h3>
                                        <Link to={`/singleRoom/${roomType}`}>
                                        <p>Click to book your room of your own choice </p>
                                    </Link>
                                    </div>
                                </div>
                            </div>

                            <div class="card ">
                                <div class="slide slide1">
                                    <div class="content">
                                        <div class="icon">
                                            <img src={card15} />
                                        </div>
                                    </div>
                                </div>
                                <div class="slide slide2">
                                    <div class="content">
                                        <h3>Single Room</h3>
                                        <Link to={`/singleRoom/${roomType}`}>
                                        <p>Click to book your room of your own choice </p>
                                    </Link>
                                    </div>
                                </div>
                            </div>
                        </>
                        else if (roomType == "double" && (roomPrice == "2000-2500" || roomPrice == "any"))
                            return <><div class="card ">
                                <div class="slide slide1">
                                    <div class="content">
                                        <div class="icon">
                                            <img src={card2} />
                                        </div>
                                    </div>
                                </div>
                                <div class="slide slide2">
                                    <div class="content">
                                        <h3>Double Room</h3>
                                        <Link to={`/singleRoom/${roomType}`}>
                                            <p>Click to book your room of your own choice </p>
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <div class="card ">
                                <div class="slide slide1">
                                    <div class="content">
                                        <div class="icon">
                                            <img src={card9} />
                                        </div>
                                    </div>
                                </div>
                                <div class="slide slide2">
                                    <div class="content">
                                        <h3>Double Room</h3>
                                        <Link to={`/singleRoom/${roomType}`}>
                                        <p>Click to book your room of your own choice </p>
                                    </Link>
                                    </div>
                                </div>
                            </div>

                            <div class="card ">
                                <div class="slide slide1">
                                    <div class="content">
                                        <div class="icon">
                                            <img src={card10} />
                                        </div>
                                    </div>
                                </div>
                                <div class="slide slide2">
                                    <div class="content">
                                        <h3>Double Room</h3>
                                        <Link to={`/singleRoom/${roomType}`}>
                                        <p>Click to book your room of your own choice </p>
                                    </Link>
                                    </div>
                                </div>
                            </div>
                        </>
                        else if (roomType == "family" && (roomPrice == "3000-3500" || roomPrice == "any"))
                            return <> <div className="card ">
                                <div class="slide slide1">
                                    <div class="content">
                                        <div class="icon">
                                            <img src={card4} />
                                        </div>
                                    </div>
                                </div>
                                <div class="slide slide2">
                                    <div class="content">
                                        <h3>Family Room</h3>
                                        <Link to={`/singleRoom/${roomType}`}>
                                            <p>Click to book your room of your own choice </p>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div class="card ">
                                <div class="slide slide1">
                                    <div class="content">
                                        <div class="icon">
                                            <img src={card5} />
                                        </div>
                                    </div>
                                </div>
                                <div class="slide slide2">
                                    <div class="content">
                                        <h3>Family Room</h3>
                                        <Link to={`/singleRoom/${roomType}`}>
                                        <p>Click to book your room of your own choice </p>
                                    </Link>
                                    </div>
                                </div>
                            </div>

                            <div class="card ">
                                <div class="slide slide1">
                                    <div class="content">
                                        <div class="icon">
                                            <img src={card12} />
                                        </div>
                                    </div>
                                </div>
                                <div class="slide slide2">
                                    <div class="content">
                                        <h3>Family Room</h3>
                                        <Link to={`/singleRoom/${roomType}`}>
                                        <p>Click to book your room of your own choice </p>
                                    </Link>
                                    </div>
                                </div>
                            </div>

                            <div class="card ">
                                <div class="slide slide1">
                                    <div class="content">
                                        <div class="icon">
                                            <img src={card13} />
                                        </div>
                                    </div>
                                </div>
                                <div class="slide slide2">
                                    <div class="content">
                                        <h3>Family Room</h3>
                                        <Link to={`/singleRoom/${roomType}`}>
                                        <p>Click to book your room of your own choice </p>
                                    </Link>
                                    </div>
                                </div>
                            </div>
                        </>
                        else if (roomType == "presidential" && (roomPrice == "4000-4500" || roomPrice == "any"))
                            return <><div class="card">
                                <div class="slide slide1">
                                    <div class="content">
                                        <div class="icon">
                                            <img src={card3} />
                                        </div>
                                    </div>
                                </div>
                                <div class="slide slide2">
                                    <div class="content">
                                        <h3>Presedential Room</h3>
                                        <Link to={`/singleRoom/${roomType}`}>
                                            <p>Click to book your room of your own choice </p>
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <div class="card ">
                                <div class="slide slide1">
                                    <div class="content">
                                        <div class="icon">
                                            <img src={card7} />
                                        </div>
                                    </div>
                                </div>
                                <div class="slide slide2">
                                    <div class="content">
                                        <h3>Presedential Room</h3>
                                        <Link to={`/singleRoom/${roomType}`}>
                                        <p>Click to book your room of your own choice </p>
                                    </Link>
                                    </div>
                                </div>
                            </div>

                            <div class="card ">
                                <div class="slide slide1">
                                    <div class="content">
                                        <div class="icon">
                                            <img src={card11} />
                                        </div>
                                    </div>
                                </div>
                                <div class="slide slide2">
                                    <div class="content">
                                        <h3>Presedential Room</h3>
                                        <Link to={`/singleRoom/${roomType}`}>
                                        <p>Click to book your room of your own choice </p>
                                    </Link>
                                    </div>
                                </div>
                            </div>
                        </>
                    })()
                }
                </div>
            </div>
        </div>
    )
}
export default SearchRooms