type Props = {
    type?: "big" | "mini";
    colorClass?: string;
}

export default function Logo({type = "big", colorClass = "#fff"}:Props){
    if(type === "big"){
        return(
            <h2 className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-indigo-600 drop-shadow-lg">Call Center Pro Academy</h2>
        )
    }

    return(
            <h2 className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-indigo-600 drop-shadow-lg">C.C.P.A</h2>
    )
}