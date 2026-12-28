package com.placetrack;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.*;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.security.Principal;
import java.time.LocalDate;
import java.util.*;
@RestController @RequestMapping("/api/applications")
class JobController {
    private final AccountRepository accounts; private final JobRepository jobs; private final ReminderRepository reminders;
    JobController(AccountRepository accounts,JobRepository jobs,ReminderRepository reminders){this.accounts=accounts;this.jobs=jobs;this.reminders=reminders;}
    record Input(@NotBlank @Size(max=100) String company,@NotBlank @Size(max=100) String role,
        @NotNull Job.Status status,@NotNull LocalDate dateApplied,@Size(max=5000) String notes,
        @Size(max=100) String salary,@Size(max=150) String location,@Size(max=2048) String jobUrl){}
    record StatusUpdate(@NotNull Job.Status status){}
    record View(Long id,String company,String role,Job.Status status,LocalDate dateApplied,String notes,String salary,String location,String jobUrl){}
    private Long owner(Principal p){return accounts.findByEmail(p.getName()).orElseThrow().id;}
    private Job find(Long id,Long owner){return jobs.findByIdAndOwnerId(id,owner).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Application not found"));}
    private View view(Job j){return new View(j.id,j.company,j.role,j.status,j.dateApplied,j.notes,j.salary,j.location,j.jobUrl);}
    private void apply(Job j,Input i){j.company=i.company().strip();j.role=i.role().strip();j.status=i.status();j.dateApplied=i.dateApplied();j.notes=i.notes();j.salary=i.salary();j.location=i.location();j.jobUrl=i.jobUrl();}
    private List<Job> filtered(Long owner,String search,Job.Status status){
        String q=search==null?"":search.strip().toLowerCase(Locale.ROOT);
        return jobs.findByOwnerIdOrderByDateAppliedDescIdDesc(owner).stream().filter(j->status==null||j.status==status)
            .filter(j->(j.company+" "+j.role+" "+Objects.toString(j.notes,"")+" "+Objects.toString(j.location,"")).toLowerCase(Locale.ROOT).contains(q)).toList();
    }
    @GetMapping List<View> list(Principal p,@RequestParam(required=false) String search,@RequestParam(required=false) Job.Status status){return filtered(owner(p),search,status).stream().map(this::view).toList();}
    @GetMapping("/{id}") View get(Principal p,@PathVariable Long id){return view(find(id,owner(p)));}
    @PostMapping @ResponseStatus(HttpStatus.CREATED) View create(Principal p,@Valid @RequestBody Input i){Job j=new Job();j.ownerId=owner(p);apply(j,i);return view(jobs.save(j));}
    @PutMapping("/{id}") View update(Principal p,@PathVariable Long id,@Valid @RequestBody Input i){Job j=find(id,owner(p));apply(j,i);return view(jobs.save(j));}
    @PatchMapping("/{id}/status") View status(Principal p,@PathVariable Long id,@Valid @RequestBody StatusUpdate i){Job j=find(id,owner(p));j.status=i.status();return view(jobs.save(j));}
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) @Transactional
    void delete(Principal p,@PathVariable Long id){Long o=owner(p);Job j=find(id,o);reminders.deleteByJobIdAndOwnerId(id,o);jobs.delete(j);}
    @GetMapping("/stats") Map<String,Long> stats(Principal p){
        Map<String,Long> counts=new LinkedHashMap<>();for(Job.Status s:Job.Status.values())counts.put(s.name(),0L);
        List<Job> all=jobs.findByOwnerIdOrderByDateAppliedDescIdDesc(owner(p));
        for(Job j:all)counts.merge(j.status.name(),1L,Long::sum);counts.put("TOTAL",(long)all.size());return counts;
    }
    @GetMapping("/export/csv") ResponseEntity<String> export(Principal p){
        StringBuilder csv=new StringBuilder("Company,Role,Status,Date applied,Location,Salary,Job URL,Notes\r\n");
        for(Job j:jobs.findByOwnerIdOrderByDateAppliedDescIdDesc(owner(p))){
            csv.append(String.join(",",List.of(cell(j.company),cell(j.role),cell(j.status.name()),cell(j.dateApplied.toString()),cell(j.location),cell(j.salary),cell(j.jobUrl),cell(j.notes)))).append("\r\n");
        }
        return ResponseEntity.ok().header(HttpHeaders.CONTENT_DISPOSITION,"attachment; filename=placetrack.csv").contentType(new MediaType("text","csv",java.nio.charset.StandardCharsets.UTF_8)).body(csv.toString());
    }
    private String cell(String input){String s=Objects.toString(input,"");String trimmed=s.stripLeading();if(!trimmed.isEmpty()&&"=+-@".indexOf(trimmed.charAt(0))>=0||s.startsWith("\t")||s.startsWith("\r")||s.startsWith("\n"))s="'"+s;return "\""+s.replace("\"","\"\"")+"\"";}
}
