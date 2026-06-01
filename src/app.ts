import {yarg} from './config/plugins/yargs.plugins';
import { ServerApp } from './presentation/server-app';

// console.log(process.argv);
// console.log(yarg)

// función anónima autoejecutable asíncrona
(async () => {
    await main();
    console.log('Executed after main!');
})();

async function main() {
    const { b, l, s, n, p } = yarg; // Destructure the arguments from yarg
    ServerApp.run({base: b, limit: l, showTable: s, fileName: n, filePath: p});
}   