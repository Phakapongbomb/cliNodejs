#!/usr/bin/env node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const date_fns_1 = require("date-fns");
const dbPath = path.join(__dirname, 'note.json');
const argv = process.argv.slice(2);
const command = argv[0];
function loadNotes() {
    try {
        const dataBuffer = fs.readFileSync(dbPath);
        return JSON.parse(dataBuffer.toString());
    }
    catch {
        return [];
    }
}
function saveNotes(notes) {
    const dataJSON = JSON.stringify(notes);
    fs.writeFileSync(dbPath, dataJSON);
}
switch (command) {
    case 'add':
        const title = argv[1];
        const body = argv[2];
        if (!title) {
            console.log('error');
            break;
        }
        const allData = loadNotes();
        const dup = allData.find((note) => note.title === title);
        if (dup) {
            console.log('this data is duplicate');
            break;
        }
        allData.push({
            title: title,
            body: body ?? '',
            createAt: new Date().toISOString()
        });
        saveNotes(allData);
        console.log('Note added success!');
        break;
    case 'list':
        const Notes = loadNotes();
        console.log('My Note');
        console.log('----------');
        if (Notes.length > 0) {
            Notes.forEach((value) => {
                console.log(`title: ${value.title}`);
                console.log(`des: ${value.body}`);
                if (value.createAt) {
                    const isoString = value.createAt;
                    const result = (0, date_fns_1.formatDistanceToNow)(new Date(isoString), { addSuffix: true });
                    console.log(`createAt: ${result}`);
                }
                else {
                    console.log(`createAt: ----`);
                }
                console.log('----------');
            });
        }
        else {
            console.log('No Data');
            console.log('----------');
        }
        break;
    case 'edit':
        break;
    case 'remove':
        const titleRemove = argv[1];
        const NewData = loadNotes().filter((v) => v.title !== titleRemove);
        saveNotes(NewData);
        console.log('Note Remove Success');
        break;
    default:
        console.log('Unknown command. Use: add, list, remove');
        break;
}
