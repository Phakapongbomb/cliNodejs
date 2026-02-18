#!/usr/bin/env node
import * as fs from 'fs';
import * as path from 'path';
import type { Note } from './types/Note'
import { formatDistanceToNow, subDays } from 'date-fns'

const dbPath = path.join(__dirname, 'note.json')

const argv = process.argv.slice(2);
const command = argv[0]

function loadNotes(): Note[] {
    try {
        const dataBuffer = fs.readFileSync(dbPath)
        return JSON.parse(dataBuffer.toString())
    } catch {
        return [];
    }
}

function saveNotes(notes: Note[]): void {
    const dataJSON = JSON.stringify(notes);
    fs.writeFileSync(dbPath, dataJSON)
}

switch (command) {
    case 'add':
        const title = argv[1]
        const body = argv[2]
        if (!title) {
            console.log('error');
            break
        }
        const allData = loadNotes()

        const dup = allData.find((note) => note.title === title)
        if (dup) {
            console.log('this data is duplicate');
            break
        }
        allData.push({
            title: title,
            body: body ?? '',
            createAt: new Date().toISOString()
        })
        saveNotes(allData)
        console.log('Note added success!');
        break;
    case 'list':
        const Notes = loadNotes()
        console.log('My Note');
        console.log('----------');
        if (Notes.length > 0) {
            Notes.forEach((value) => {
                console.log(`title: ${value.title}`);
                console.log(`des: ${value.body}`);
                if (value.createAt) {
                    const isoString = value.createAt
                    const result = formatDistanceToNow(new Date(isoString), { addSuffix: true });
                    console.log(`createAt: ${result}`);
                } else {
                    console.log(`createAt: ----`);
                }
                console.log('----------');
            })
        } else {
            console.log('No Data');
            console.log('----------');
        }
        break;
    case 'edit':

        break;
    case 'remove':
        const titleRemove = argv[1]
        const NewData = loadNotes().filter((v) => v.title !== titleRemove)
        saveNotes(NewData)
        console.log('Note Remove Success');
        break;
    default:
        console.log('Unknown command. Use: add, list, remove');
        break;
}