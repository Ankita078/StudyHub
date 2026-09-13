import gryffindorHero from "../../assets/gryffindorhero.png";
import grylogo from "../../assets/grylogo.jpg";
import slytherinheroimg from "../../assets/slytherinheroimg.png";
import hafflepuff from "../../assets/hafflepuff.png";
import ravenclawhero from "../../assets/ravenclawhero.png";
import slytherinlogo from "../../assets/slytherinlogo.png";


const houseData = {

    ravenclaw: {

        name: "Ravenclaw",

        quote: "Greatness begins where ambition never ends.",

        theme: "ravenclaw",

        heroImage: ravenclawhero,


    },


    gryffindor: {

        name: "Gryffindor",

        theme: "gryffindor",

        quote: "Their daring, nerve and chivalry set Gryffindors apart.",

        heroImage: gryffindorHero,


    },


    slytherin: {

        name: "Slytherin",

        theme: "slytherin",

        quote: "Those cunning folk use any means to achieve their ends.",

        heroImage: slytherinheroimg,



    },


    hufflepuff: {

        name: "Hufflepuff",

        theme: "hufflepuff",

        quote: "Those patient Hufflepuffs are true and unafraid of toil.",

        heroImage: hafflepuff,

    }

};


export default houseData;