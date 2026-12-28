package com.placetrack;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.security.Principal;
import java.time.LocalDateTime;
import java.util.*;
@RestController @RequestMapping("/api/reminders")
class ReminderController {
    private final AccountRepository accounts; private final ReminderRepository reminders; private final JobRepository jobs;
    ReminderController(AccountRepository accounts,ReminderRepository reminders,JobRepository jobs){this.accounts=accounts;this.reminders=reminders;this.jobs=jobs;}
    record Input(Long jobId,@NotBlank @Size(max=200) String title,@Size(max=1000) String description,@NotNull LocalDateTime dueDate,@NotNull Reminder.Type type){}
    record View(Long id,Long jobId,String title,String description,LocalDateTime dueDate,Reminder.Type type,boolean completed){}
    private Long owner(Principal p){return accounts.findByEmail(p.getName()).orElseThrow().id;}
    private Reminder find(Long id,Long o){return reminders.findByIdAndOwnerId(id,o).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Reminder not found"));}
    private View view(Reminder r){return new View(r.id,r.jobId,r.title,r.description,r.dueDate,r.type,r.completed);}
    private void apply(Reminder r,Input i,Long o){
        if(i.jobId()!=null&&jobs.findByIdAndOwnerId(i.jobId(),o).isEmpty())throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Application not found");
        r.jobId=i.jobId();r.title=i.title().strip();r.description=i.description();r.dueDate=i.dueDate();r.type=i.type();
    }
    @GetMapping List<View> list(Principal p){return reminders.findByOwnerIdOrderByDueDateAsc(owner(p)).stream().map(this::view).toList();}
    @PostMapping @ResponseStatus(HttpStatus.CREATED) View create(Principal p,@Valid @RequestBody Input i){Long o=owner(p);Reminder r=new Reminder();r.ownerId=o;apply(r,i,o);return view(reminders.save(r));}
    @PutMapping("/{id}") View update(Principal p,@PathVariable Long id,@Valid @RequestBody Input i){Long o=owner(p);Reminder r=find(id,o);apply(r,i,o);return view(reminders.save(r));}
    @PatchMapping("/{id}/complete") View complete(Principal p,@PathVariable Long id){Reminder r=find(id,owner(p));r.completed=!r.completed;return view(reminders.save(r));}
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) void delete(Principal p,@PathVariable Long id){reminders.delete(find(id,owner(p)));}
}
