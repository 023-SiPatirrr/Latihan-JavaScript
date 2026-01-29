let nilai = [60,72,67,80,90,84,85,50]

for (let i = 0; i < nilai.length; i++) {
    if (nilai[i] >= 90){
        console.log("Predikat A");
        
    }else if (nilai[i] >= 80){
        console.log("Predikat B");
        
    }else if (nilai[i] >= 70){
        console.log("Predikat C");
        
    }else if (nilai[i] >= 60){
        console.log("Predikat D");
        
    }
    
}

let daftarnama = ["ipul", "shadow", "nigas", "dekZ", "salahevan"]

for (let i = 0; i < daftarnama.length; i++) {
    console.log(daftarnama[i]);
}

let menu = prompt("Pilih menu! (1-4)");

switch (menu) {
    case "1":

    let inputnilai = prompt("Masukan Nilai!");
    if (inputnilai >= 90){
        alert("Predikat A")
        
    }else if (inputnilai >= 80){
        alert("Predikat B")
        
    }else if (inputnilai >= 70){
        alert("Predikat C")
        
    }else if (inputnilai <= 60){
        alert("Predikat D")
    }else {
        alert("Input Tidak Valid")
    }
        break;
    case "2":
        console.log("Menu 2");
        break;
    case "3":
        console.log("Menu 3");
        break;
    case "4":
        console.log("Menu 4");
        break;

    default:
        break;
}