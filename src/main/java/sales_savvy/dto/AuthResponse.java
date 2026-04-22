package sales_savvy.dto;

public class AuthResponse {
    private String token;
    private String type;
    private String username;
    private String role;  

    public AuthResponse(String token, String type, String username, String role) {
        this.token = token;
        this.type = type;
        this.username = username;
        this.role = role;
    }

    public String getToken() { return token; }
    public String getType() { return type; }
    public String getUsername() { return username; }
    public String getRole() { return role; }  
}