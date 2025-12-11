type Props = {
    type?: "big" | "mini";
    BgColor?: string;
}

export default function Logo({type = "big", BgColor = "#fff"}:Props){
    if(type === "big"){
        return(
            <h2 className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent drop-shadow-lg" 
            style={{backgroundColor: BgColor}}>Call Center Pro Academy</h2>
        )
    }

    return(
            <h2 className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent drop-shadow-lg" 
            style={{backgroundColor: BgColor}}>C.C.P.A</h2>
    )
}