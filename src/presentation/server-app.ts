import { SaveFileUseCase } from "../domain/save-file.use-case";
import { CreateTableUseCase } from "../domain/use-cases/create-table.use-case";


interface RunOptions {
    base: number;
    limit: number;
    showTable: boolean;
    fileName: string;
    filePath: string;  
}

export class ServerApp {
    static run({base, limit, showTable, fileName, filePath}: RunOptions) {
        console.log('ServerApp is running...');
        // console.log(base, limit, showTable);
        // Primer caso de uso: Crear la tabla de multiplicar
        const table = new CreateTableUseCase().execute({base, limit});

        // Segundo caso de uso: Guardar la tabla en un archivo
        const fileWasCreated = new SaveFileUseCase()
            .execute({fileContent: table, fileName, filePath});
     
        // Mostrar la tabla en consola si el argumento showTable es true
        if (showTable) console.log(table);

        // Mostrar un mensaje indicando si el archivo fue creado exitosamente o si hubo un error
        (fileWasCreated)
            ? console.log('File was created successfully!')
            : console.log('There was an error creating the file.');
     
    }
} 