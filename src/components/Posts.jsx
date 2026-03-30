import Replies from "./Replies.jsx";

const Posts = ({kitty}) => {

    // Kitty is a single object while doggy (see PostContainer.jsx) is an array of objects. Kitty is a single object with src, alt, content, and date as properties.
    let {img, alt, date, content} = kitty

    return (
        <div style = {{border: "1px white solid"}}>
            <h1>I am a Post.</h1>
            <img src={img} alt={alt}/>
            <p>Date: {date}</p>
            <p>Post Content: {content}</p>
            <div>
                <button>Like</button>
                <button>Dislike</button>
            </div>

            <div>
                <button>REPLY</button>
            </div>
            <div>
                {/*<Replies/>*/}
                {/*<Replies/>*/}
                {/*<Replies/>*/}
            </div>
        </div>

    )
}

export default Posts;