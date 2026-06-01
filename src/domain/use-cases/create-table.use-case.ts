
export interface ICreateTableUseCase {
    execute(options: createTableOptions): string;
}   

export interface createTableOptions {
    base: number;
    limit?: number;
}

export class CreateTableUseCase implements ICreateTableUseCase {
    
    constructor(
        /*
        * DI - Dependency Injection: In a more complex application, you might want to inject dependencies such as a file system service, a logger, or a configuration service. This allows for better separation of concerns and makes the code more testable.
        */
    ) {}

    // Execution method for the use case
    execute(options: createTableOptions): string {
        const { base, limit = 10 } = options;
        let outputMessage = '';
        const header = `=== Multiplication Table for ${base} ===\n`;
        outputMessage += header;
        for (let i = 1; i <= limit; i++) {
            outputMessage += `${base} x ${i} = ${base * i}\n`;
        }
        return outputMessage;
    }
}