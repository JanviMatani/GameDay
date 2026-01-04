import java.util.Scanner;
import java.io.File;
import java.io.FileNotFoundException;
public class csvTrial{
	public static  void main(String[] args){
		String filepath = "Data.csv";
		try{
			File file = new File(filepath);
			Scanner sc = new Scanner(file);
			if(sc.hasNextLine())
			{String header = sc.nextLine();
             System.out.println("Header: " + header);}
			
			 while(sc.hasNextLine()){
				 
				 
				 String Line = sc.nextLine();
				 String []values = Line.split(",");
				 
				if(values[2].equals("N/A")|| values[2].equals("MISSING") || values[3].equals("N/A") || values[3].equals("MISSING") || Integer.parseInt(values[3])<0 )
				{
					continue;
				}
				else
					
					{
						try{int num=Integer.parseInt(values[2]);
						System.out.println("Date: "+values[0]+" City: "+values[1]+" Temperature: "+values[2]+" Humidity "+values[3]+" Status "+values[4]);
						int max=1;
						for()
						}
						
						catch(NumberFormatException e)
						{
							continue;
						}
					}
			 }
			sc.close();
		}
		catch(FileNotFoundException e){
			System.out.println("Error:The File"+filepath+"was not found");
		}
	}
}