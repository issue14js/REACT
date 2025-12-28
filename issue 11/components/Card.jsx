import React from 'react'




const Card = (props) => {


    return (
        <div  >
            <div className="card bg-blue-200 w-60 h-75 flex flex-col p-1 rounded-2xl ">
                <div className="avtar w-full bg-green-400 h-20 rounded-2xl text-xs flex justify-end items-start p-1 "  style={{
          backgroundImage: `url(${props.item.avatar})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}>
                    <button className='follow-btn font-bold border-0 p-2 rounded-xl '>Follow </button>
                </div>
           <div
  className="logo h-20 w-20 -top-9 left-3 border-2 border-white rounded-full relative"
  style={{
    backgroundImage: `url(${props.item.avatar})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
></div>

                <div className="user-info -mt-7 ml-3 mb-3 w-50">
                    <h1 className="Username font-bold text-xl  "> {props.item.username} </h1>
                    <div className="bio text-xs ">{props.item.bio}</div>
                </div>
                <div className="post-content flex mt-2  justify-around ">
                    <div className="likes  flex flex-col justify-center items-center w-15">
                        <p className=" font-bold">{props.item.likes}</p>
                        <span className='like-text text-xs'>Likes</span>
                    </div>
                    <div className="posts flex flex-col justify-center items-center  w-15">
                        <p className=" font-bold">{props.item.posts}</p>
                        <span className='post-text text-xs'>Posts</span>
                    </div>
                    <div className="views  flex flex-col justify-center items-center w-15">
                        <p className=" font-bold">{props.item.views}</p>
                        <span className='view-text text-xs'>Views</span>
                    </div>
                </div>
                <div className="more-socialMedia w-full h-8 mt-5 text-xl flex justify-around">
                    <i class="ri-instagram-line "></i>
                  <i class="ri-mail-line"></i>
                    <i class="ri-threads-line"></i>
                </div>
            </div>
        </div>
    )
}

export default Card
