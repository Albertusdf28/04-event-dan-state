export default function Tombol_1(){
    // Menambahkan fungsi untuk menangani klik tombol
    function handleClick(){
        alert("Tombol telah ditekan!!");
    }
    function handleMouseOver(){
        alert("Eits, mau mencet tombol ya?");
    }
    return (
        <button 
            className="bg-blue-500 hover:bg-blue-700 text-white"
            onClick={handleClick}
            onMouseOver={handleMouseOver}
        >
            Ini tombol
        </button>
    );
}

export function Tombol_2({isiPesan, namaTombol}: { isiPesan: string; namaTombol: string }){
    return (
        <button 
            className="bg-blue-500 hover:bg-blue-700 text-white p-2 rounded"
            onClick={() => alert(isiPesan)}
        >
            {namaTombol}
        </button>
    );
}

export function Tombol_3({isiPesan, namaTombol}: { isiPesan: string; namaTombol: string }){
    return (
        <button 
            className="bg-green-400 hover:bg-green-700 text-white p-2 rounded m-2"
            onClick={(e) => {
                    e.stopPropagation();
                    alert(isiPesan)
                }
            }
        >
            {namaTombol}
        </button>
    );
}