package com.placetrack;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.dao.DataIntegrityViolationException;
import java.security.Principal;
import java.util.*;
@RestController @RequestMapping("/api/auth")
class AuthController {
    private final AccountRepository accounts; private final PasswordEncoder encoder;
    AuthController(AccountRepository accounts,PasswordEncoder encoder){this.accounts=accounts;this.encoder=encoder;}
    record Signup(@NotBlank @Size(max=50) String name,@NotBlank @Email @Size(max=254) String email,@NotBlank @Size(min=8,max=72) String password){}
    record Profile(Long id,String name,String email){}
    @GetMapping("/csrf") Map<String,String> csrf(CsrfToken token){return Map.of("header",token.getHeaderName(),"token",token.getToken());}
    @PostMapping("/signup") @ResponseStatus(HttpStatus.CREATED)
    Profile signup(@Valid @RequestBody Signup input){
        String email=input.email().strip().toLowerCase(Locale.ROOT);
        if(input.password().getBytes(java.nio.charset.StandardCharsets.UTF_8).length>72) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Password is too long");
        if(accounts.existsByEmail(email)) throw new ResponseStatusException(HttpStatus.CONFLICT,"Email already registered");
        try {
            Account a=accounts.saveAndFlush(new Account(input.name().strip(),email,encoder.encode(input.password())));
            return new Profile(a.id,a.name,a.email);
        } catch(DataIntegrityViolationException e){throw new ResponseStatusException(HttpStatus.CONFLICT,"Email already registered");}
    }
    @GetMapping("/me") Profile me(Principal p){Account a=accounts.findByEmail(p.getName()).orElseThrow();return new Profile(a.id,a.name,a.email);}
}
