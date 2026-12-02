import * as xlsx from 'xlsx';

export class Excelreader{
    static getData(sheetName:string){
        const workbook= xlsx.readFile('data/testData.xlsx')
        
        const worksheet=workbook.Sheets[sheetName]

        const data= xlsx.utils.sheet_to_json(worksheet)
        return data;
        
    }
}