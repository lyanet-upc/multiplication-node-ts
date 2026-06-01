import fs from 'fs'; // It should be done in the implementation of the use case, not in the interface definition. The interface should only define the contract for the use case, while the implementation can handle the specific details of how to save a file, including importing necessary modules like fs.

export interface ISaveFileUseCase {
    execute: ( options: SaveFileOptions ) => boolean;
}
// Promise<void> indicates that the function is asynchronous and does not return a value. It will either resolve successfully or reject with an error.

export interface SaveFileOptions {
    filePath?: string;
    fileName?: string;
    fileContent: string;
}

export class SaveFileUseCase implements ISaveFileUseCase {

    constructor(
        /** repository**/
    ) {}

   execute(options: SaveFileOptions): boolean {
        const { filePath = './outputs', fileName = 'table', fileContent } = options;
        try {
            fs.mkdirSync(filePath, { recursive: true });
            fs.writeFileSync(`${filePath}/${fileName}.txt`, fileContent);
            console.log(`File saved successfully to ${filePath}/${fileName}`);
            return true;
        } catch (error) {
            console.error(`Error saving file to ${filePath}/${fileName}:`, error);
            return false; // Return false if there was an error
            // Aqui podríamos winstone el error o manejarlo de alguna otra forma dependiendo de las necesidades de la aplicación
        }
    }           
}

/*
 async execute(options: SaveFileOptions): Promise<void> {
        const { filePath, fileContent } = options;
        const fs = await import('fs/promises');
        try {
            await fs.writeFile(filePath, fileContent);
            console.log(`File saved successfully to ${filePath}`);
        } catch (error) {
            console.error(`Error saving file to ${filePath}:`, error);
            throw error; // Re-throw the error after logging it
        }
    }
*/