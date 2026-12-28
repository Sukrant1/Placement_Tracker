package com.placetrack;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.web.servlet.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.hamcrest.Matchers.*;
@SpringBootTest(properties={"spring.datasource.url=${TEST_DB_URL:jdbc:h2:mem:placetrack;MODE=MySQL;DB_CLOSE_DELAY=-1}","spring.datasource.username=${TEST_DB_USER:sa}","spring.datasource.password=${TEST_DB_PASSWORD:}","spring.jpa.hibernate.ddl-auto=create-drop"})
@AutoConfigureMockMvc
class PlaceTrackIntegrationTest {
    @Autowired MockMvc mvc; @Autowired ObjectMapper json;
    private MockHttpSession user(String email) throws Exception {
        mvc.perform(post("/api/auth/signup").with(csrf()).contentType(MediaType.APPLICATION_JSON).content(json.writeValueAsString(java.util.Map.of("name","Demo","email",email,"password","safe-demo-password")))).andExpect(status().isCreated());
        return (MockHttpSession)mvc.perform(post("/api/auth/login").with(csrf()).param("email",email).param("password","safe-demo-password")).andExpect(status().isNoContent()).andReturn().getRequest().getSession(false);
    }
    String job(String company){return "{\"company\":\""+company+"\",\"role\":\"Java Intern\",\"status\":\"APPLIED\",\"dateApplied\":\"2026-12-28\",\"notes\":\"Test notes\",\"location\":\"Delhi\"}";}
    long create(MockHttpSession s,String name) throws Exception {
        return json.readTree(mvc.perform(post("/api/applications").session(s).with(csrf()).contentType(MediaType.APPLICATION_JSON).content(job(name))).andExpect(status().isCreated()).andReturn().getResponse().getContentAsString()).get("id").asLong();
    }
    @Test void signupLoginAndLogout() throws Exception {
        MockHttpSession s=user("login@example.test");
        mvc.perform(get("/api/auth/me").session(s)).andExpect(status().isOk()).andExpect(jsonPath("$.email").value("login@example.test")).andExpect(jsonPath("$.passwordHash").doesNotExist());
        mvc.perform(post("/api/auth/logout").session(s).with(csrf())).andExpect(status().isNoContent());
        mvc.perform(get("/api/auth/me")).andExpect(status().isUnauthorized());
    }
    @Test void unauthenticatedAndCsrfBlocked() throws Exception {
        mvc.perform(get("/api/applications")).andExpect(status().isUnauthorized());
        MockHttpSession s=user("csrf@example.test");
        mvc.perform(post("/api/applications").session(s).contentType(MediaType.APPLICATION_JSON).content(job("No CSRF"))).andExpect(status().isForbidden());
    }
    @Test void jobLifecycleSearchStatsAndExport() throws Exception {
        MockHttpSession s=user("jobs@example.test");long id=create(s,"Acme");
        mvc.perform(get("/api/applications").session(s).param("search","acme")).andExpect(status().isOk()).andExpect(jsonPath("$",hasSize(1)));
        mvc.perform(patch("/api/applications/"+id+"/status").session(s).with(csrf()).contentType(MediaType.APPLICATION_JSON).content("{\"status\":\"INTERVIEW\"}")).andExpect(status().isOk()).andExpect(jsonPath("$.status").value("INTERVIEW"));
        mvc.perform(get("/api/applications/stats").session(s)).andExpect(status().isOk()).andExpect(jsonPath("$.INTERVIEW").value(1));
        mvc.perform(get("/api/applications/export/csv").session(s)).andExpect(status().isOk()).andExpect(content().string(containsString("Acme")));
        mvc.perform(delete("/api/applications/"+id).session(s).with(csrf())).andExpect(status().isNoContent());
        mvc.perform(get("/api/applications").session(s)).andExpect(jsonPath("$",hasSize(0)));
    }
    @Test void otherAccountCannotReadOrEdit() throws Exception {
        MockHttpSession a=user("a@example.test"),b=user("b@example.test");long id=create(a,"Private");
        mvc.perform(get("/api/applications/"+id).session(b)).andExpect(status().isNotFound());
        mvc.perform(put("/api/applications/"+id).session(b).with(csrf()).contentType(MediaType.APPLICATION_JSON).content(job("Stolen"))).andExpect(status().isNotFound());
        mvc.perform(delete("/api/applications/"+id).session(b).with(csrf())).andExpect(status().isNotFound());
        mvc.perform(get("/api/applications").session(b)).andExpect(jsonPath("$",hasSize(0)));
    }
    @Test void validationAndCsvInjection() throws Exception {
        MockHttpSession s=user("validation@example.test");
        mvc.perform(post("/api/applications").session(s).with(csrf()).contentType(MediaType.APPLICATION_JSON).content(job(""))).andExpect(status().isBadRequest());
        create(s,"=1+2");
        mvc.perform(get("/api/applications/export/csv").session(s)).andExpect(content().string(containsString("'=1+2")));
    }
    @Test void reminderLifecycleAndCleanup() throws Exception {
        MockHttpSession s=user("reminder@example.test"),other=user("other@example.test");long id=create(s,"Company");
        String body="{\"jobId\":"+id+",\"title\":\"Interview\",\"dueDate\":\"2027-01-03T10:00:00\",\"type\":\"INTERVIEW\"}";
        mvc.perform(post("/api/reminders").session(other).with(csrf()).contentType(MediaType.APPLICATION_JSON).content(body)).andExpect(status().isNotFound());
        long rid=json.readTree(mvc.perform(post("/api/reminders").session(s).with(csrf()).contentType(MediaType.APPLICATION_JSON).content(body)).andExpect(status().isCreated()).andReturn().getResponse().getContentAsString()).get("id").asLong();
        mvc.perform(patch("/api/reminders/"+rid+"/complete").session(other).with(csrf())).andExpect(status().isNotFound());
        mvc.perform(patch("/api/reminders/"+rid+"/complete").session(s).with(csrf())).andExpect(status().isOk()).andExpect(jsonPath("$.completed").value(true));
        mvc.perform(delete("/api/applications/"+id).session(s).with(csrf())).andExpect(status().isNoContent());
        mvc.perform(get("/api/reminders").session(s)).andExpect(jsonPath("$",hasSize(0)));
    }
}
