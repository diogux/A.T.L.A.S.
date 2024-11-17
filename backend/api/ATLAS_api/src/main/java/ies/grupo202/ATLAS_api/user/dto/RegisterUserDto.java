package ies.grupo202.ATLAS_api.user.dto;


public class RegisterUserDto {
    private String email;
    
    private String password;
    
    private String fullName;

    // Getter para email 
    public String getEmail() { 
        return email; 
    } 
    // Setter para email 
    public void setEmail(String email) { 
        this.email = email; 
    } 
    // Getter para password 
    public String getPassword() { 
        return password; 
    } 
    // Setter para password 
    public void setPassword(String password) { 
        this.password = password; 
    } 
    // Getter para fullName 
    public String getFullName() { 
        return fullName; 
    } 
    // Setter para fullName 
    public void setFullName(String fullName) { 
        this.fullName = fullName; 
    }
}
