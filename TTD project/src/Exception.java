import java.io.FileWriter;

public class Exception {
    public static void main(String[] args) {
        FileWriter fw1 = new FileWriter("ExceptionFile.txt");

        try {
            fw1.write("Hi How are you?");
            fw1.write("This the file");
        }

        catch (Exception e){
            System.out.println(e);
        }
    }
}
