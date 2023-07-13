const XLSX = require('xlsx');//read xlsx
const path = require("path");//get directories

// Step 1: Load the Excel file
const filePath = path.resolve(__dirname, "zones.xlsx");//Get local directory path
const workbook = XLSX.readFile(filePath);

// Step 2: Select the desired sheet
const sheetName = workbook.SheetNames[0]; // reads the first sheet
const sheet = workbook.Sheets[sheetName];

// Step 3: Parse the sheet data
const jsonData = XLSX.utils.sheet_to_json(sheet);

// Step 4: Work with the data
jsonData.forEach(row => {
  console.log(row.Name, row.Distance, row.Lat, row.Lon);
});

/*for(let row = 0; row < jsonData.length; row++){
  await wait(1000); //the API has rate limits, make sure we're not requesting too quickly
  //console.log(jsonData[row]);
 //console.log(jsonData[row].Name,jsonData[row].Distance,jsonData[row].Lat,jsonData[row].Lon);
  createZone(jsonData[row].Name,jsonData[row].Distance,jsonData[row].Lat,jsonData[row].Lon);
}*/