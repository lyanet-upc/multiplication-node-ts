// Adapter for yargs plugins
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

export const yarg = yargs(hideBin(process.argv)) // ocultar los argumentos de node y el archivo ejecutado
    .options({
        b: {
            alias: 'base',
            type: 'number',
            description: 'Base number for multiplication table',
            demandOption: true,
            //default: 5
        },
        l: {
            alias: 'limit',
            type: 'number',
            description: 'Limit for multiplication table',
            demandOption: true,
            default: 10
        },
        s: {
            alias: 'show',
            type: 'boolean',
            description: 'Show the multiplication table in console',
            default: false
        },
        n: {
            alias: 'name',
            type: 'string',
            description: 'Name of the output file (without extension)',
            default: 'table'
        },
        p: {
            alias: 'path',
            type: 'string',
            description: 'Path to save the output file',
            default: './outputs'
        }   
    })
    .check((argv) => {
        if (isNaN(argv.b) || argv.b <= 0) {
            throw new Error('Base must be a number greater than 0');
        }
        if (isNaN(argv.l)) {
            throw new Error('Limit must be a number');
        }
        // Validar que los argumentos de n y p sean strings si se proporcionan, y que no sean cadenas vacías
        if ((typeof argv.n === 'string') && argv.n.trim() === '') {
            throw new Error('Name cannot be an empty string');
        }
        if ((typeof argv.p === 'string') && argv.p.trim() === '') {
            throw new Error('Path cannot be an empty string');
        }
        return true; // tell yargs that the arguments are valid
    })     
    .parseSync();
/*export const yargsAdapter = (plugin: any) => {
    return (argv: string[]) => {
        const parser = yargs(hideBin(argv));
        plugin(parser);
        parser.parse();
    };
};*/