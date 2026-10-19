
import React, { useEffect, useRef, useState } from "react";

export default function Rev1(props) {
    console.log(props);

    // State variables
    const [count, setCount] = useState(0);
    const [age, setAge] = useState(20);

    // Ref variable
    let x1 = useRef();

    // Change state instead of modifying props
    function myfunc1() {
        setCount(count + 1);
        setAge(age + 1);
    }

    // Change content using ref
    function myfunc4() {
        x1.current.innerHTML = "test data using ref variable";
    }

    // Runs after each render
    useEffect(() => {
        console.log("useeffect state var", count, age);
    });

    function myfunc2() {
        setCount(count + 2);
    }

    function myfunc3() {
        setAge(age + 5);
    }

    return (
        <div className="w-6xl mx-auto p-3">
            <h1 className="uppercase text-3xl">Props</h1>

            <p>{props.p1}</p>
            <p>{props.p2}</p>

            <button
                className="bg-pink-200 p-2"
                onClick={myfunc1}
            >
                Change
            </button>

            <hr />

            <h1 className="uppercase text-3xl">State Variables</h1>

            <p>Count: {count}</p>
            <button className="bg-blue-200 p-2" onClick={myfunc2}>
                Change Count
            </button>

            <p>Age: {age}</p>
            <button className="bg-green-200 p-2" onClick={myfunc3}>
                Change Age
            </button>

            <hr />

            <h1 className="uppercase text-3xl">Ref Variable</h1>

            <p ref={x1}>test</p>

            <button className="bg-yellow-200 p-2" onClick={myfunc4}>
                Change4
            </button>
        </div>
    );
}
