
function Student(props){
    return(
        <div >
            <h1> My name is {props.name}</h1>
                <p>I am studying {props.course}</p>
        </div>
    );
}

export default Student;