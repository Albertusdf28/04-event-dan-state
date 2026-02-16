"use client";
import Tombol_1 from "@/src/components/button";

export default function Home(){
    // Menambahkan fungsi untuk menangani klik tombol
    function handleClick(){
        alert("Tombol telah ditekan!!");
    }
    function handleMouseOver(){
        alert("Eits, mau mencet tombol ya?");
    }
    return(
        <>
            <div 
                className="container mx-auto"
                onClick={handleClick}
                onMouseOver={handleMouseOver}
            >
                <h2>Kuis Kota</h2>
                <Tombol_1 />
            </div>
        </>
    );
}