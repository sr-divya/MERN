/*

const fs = require("fs");
const { readFile } = require("fs/promises");

fs.writeFile("message.text","Divyanshi Sengar",(err)=>{
    if(err) throw err;
    console.log("File created successfully");
})

readFile("message.txt",(err,data)=>{
    if(err) throw err;
    console.log(data);
})

import { readFile } from 'node:fs';

readFile('message.txt','utf8' ,(err, data) => {
    if (err) throw err;
    console.log(data);
});

*/

/* var generateName = require('sillyname');

import generateName from "sillyname";

var sillyName = generateName();

console.log(`My name is ${sillyName}`);

*/

/*

import {randomSuperhero} from "superheroes";
// let hero=randomSuperhero();
const name=randomSuperhero();
console.log(`I am ${name}`);

*/

// QR CODE GENERATOR

import inquirer from "inquirer";
// var qr = require('qr-image');
import qr from 'qr-image';
import fs from "fs";

inquirer
    .prompt([
        {
            "message": "Type in your URL",
            "name": "URL"

        }
    ])
    .then((answers) => {
        const url = answers.URL;
        var qr_svg = qr.image(url);
        qr_svg.pipe(fs.createWriteStream("qr_img.png"));

        fs.writeFile("URL.text", url, (err) => {
            if (err) throw err;
            console.log("File created successfully");
        })
    })
    .catch((error) => {
        if (error.isTtyError) {
            // Prompt couldn't be rendered in the current environment
        } else {
            // Something else went wrong
        }
    });