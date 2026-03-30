import Posts from "./Posts.jsx";

const PostContainer = ({doggy}) => {
    //Array.map() returns a NEW array. In the map(), call each element, "post." Doggy is considered an array of objects. We are iteraring through the array of objects. Need to call that element something (e.g. in this case, it is called post).

    let results = doggy.map((posts) => {

        return <Posts kitty ={posts}/>
        }
    )

    return (
        <div style = {{border: "4px blue solid"}}>
            <h1>I am the Post Container</h1>
            {results}
        </div>

    )
}

export default PostContainer;