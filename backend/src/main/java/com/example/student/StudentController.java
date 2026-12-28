package com.example.student;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
@RestController
@RequestMapping("/api/students")
public class StudentController {
  private final StudentRepository repository;
  public StudentController(StudentRepository repository){ this.repository=repository; }
  @GetMapping public List<Student> all(){ return repository.findAll(); }
  @PostMapping @ResponseStatus(HttpStatus.CREATED)
  public Student create(@RequestBody Student student){
    if(student.getName()==null || student.getName().isBlank() || student.getEmail()==null || student.getEmail().isBlank())
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Name and email are required");
    return repository.save(student);
  }
  @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
  public void delete(@PathVariable Long id){
    if(!repository.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
    repository.deleteById(id);
  }
}
