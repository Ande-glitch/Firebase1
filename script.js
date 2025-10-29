// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getDatabase, ref, set, child, get, update, remove } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

let NameBox = document.getElementById("NameBox")
let RollBox = document.getElementById("RollBox")
let SecBox = document.getElementById("SecBox")
let Genbox = document.getElementById("Genbox")

let Insbtn = document.getElementById("Insbtn")
let Selbtn = document.getElementById("Selbtn")
let Updbtn = document.getElementById("Updbtn")
let Delbtn = document.getElementById("Delbtn")

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
apiKey: "AIzaSyADjA1puic_6QADTcWO_1z3qWTfYzvkXWk",
authDomain: "fir-prosjekt-33e4b.firebaseapp.com",
projectId: "fir-prosjekt-33e4b",
storageBucket: "fir-prosjekt-33e4b.firebasestorage.app",
messagingSenderId: "814484935420",
appId: "1:814484935420:web:6abe24bb944d52cc22fd79"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getDatabase()

function InsertData() {
    set(ref(db, "TheStudents/"+RollBox.value),{ //Importert funksjon som legger til data med referanse til databasen og "TheStudents/Role number?"
        NameOfStd: NameBox.value,
        RollNo: RollBox.value, //Hvis RollBox.value er tom betyr det at den er i "TheStudents/ fil strukturen"
        Gender: Genbox.value,
        Section: SecBox.value,
    })
    .then(() => {
        alert("data stored successfully")
    })
    .catch((error)=> {
        alert("unsuccessful, error"+error)
    })
}

function SelectData() {
    const dbref = ref(db)

    get(child(dbref, "TheStudents/"+RollBox.value)).then((snapshot) => { //Få child av "TheStudents" datafeltet med fil struktur ./role number
        if(snapshot.exists()) { //snapshot er en data i en datalokasjon
            NameBox.value = snapshot.val().NameOfStd;
            SecBox.value = snapshot.val().Section;
            Genbox.value = snapshot.val().Gender;
        }
        else {
            alert("no data found")
        }
    })
    .catch((error) => {
        alert("unsuccessful, error"+error)
    })
}

function UpdateData() {
    update(ref(db, "TheStudents/"+RollBox.value),{
        NameOfStd: NameBox.value,
        Gender: Genbox.value,
        Section: SecBox.value,
    })
    .then(() => {
        alert("data stored successfully")
    })
    .catch((error)=> {
        alert("unsuccessful, error"+error)
    })
}

function DeleteData() {
    remove(ref(db, "TheStudents/"+RollBox.value))
    .then(() => {
        alert("data removed successfully")
    })
    .catch((error) => {
        alert("unsuccessful, error"+error)
    })
}

Insbtn.addEventListener("click", InsertData)
Selbtn.addEventListener("click", SelectData)
Updbtn.addEventListener("click", UpdateData)
Delbtn.addEventListener("click", DeleteData)