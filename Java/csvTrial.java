import java.util.Scanner;
import java.io.File;
import java.io.FileNotFoundException;

public class csvTrial {

    public static void main(String[] args) {

        String filepath = "Data.csv";

        int validCount = 0;

        int maxTemp = Integer.MIN_VALUE;
        String hottestDate = "";
        String hottestCity = "";

        Scanner input = new Scanner(System.in);
        System.out.print("Enter Target City: ");
        String targetCity = input.nextLine();

        int sumTemp = 0;
        int countTemp = 0;

        try {
            File file = new File(filepath);
            Scanner sc = new Scanner(file);

            while (sc.hasNextLine()) {

                String line = sc.nextLine();
                String[] values = line.split(",");

                if (values.length != 5) {
                    continue;
                }

                String date = values[0];
                String city = values[1];
                String tempStr = values[2];
                String humidityStr = values[3];
                String status = values[4];

                
                if (tempStr.equals("MISSING") || tempStr.equals("N/A") ||
                    humidityStr.equals("MISSING") || humidityStr.equals("N/A")) {
                    continue;
                }

                int temperature;
                int humidity;

                try {
                    temperature = Integer.parseInt(tempStr);
                    humidity = Integer.parseInt(humidityStr);
                } catch (NumberFormatException e) {
                    continue;
                }

                
                if (humidity < 0) {
                    continue;
                }

                
                validCount++;

                
                if (temperature > maxTemp) {
                    maxTemp = temperature;
                    hottestDate = date;
                    hottestCity = city;
                }

                
                if (city.equalsIgnoreCase(targetCity)) {
                    sumTemp += temperature;
                    countTemp++;
                }
            }

            sc.close();

        } catch (FileNotFoundException e) {
            System.out.println("Error: File not found");
            return;
        }

        
        System.out.println("Total Valid Records: " + validCount);

        if (validCount > 0) {
            System.out.println(
                "Hottest Day: " + hottestDate + " " +
                hottestCity + " (" + maxTemp + "C)"
            );
        }

        if (countTemp > 0) {
            int average = sumTemp / countTemp;
            System.out.println("Average Temp for " + targetCity + ": " + average);
        } else {
            System.out.println("Average Temp for " + targetCity + ": No Data");
        }

        input.close();
    }
}
