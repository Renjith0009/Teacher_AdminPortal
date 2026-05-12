package com.teacherportal.api.controller;

import com.teacherportal.api.model.*;
import com.teacherportal.api.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired private TeacherRepository teacherRepo;
    @Autowired private WorkshopRepository workshopRepo;
    @Autowired private MessageRepository messageRepo;
    @Autowired private NewsRepository newsRepo;

    @GetMapping
    public DashboardData getDashboard() {
        DashboardData data = new DashboardData();
        // Assuming there's at least one teacher (Jane Doe seeded)
        data.setTeacher(teacherRepo.findById(1L).orElse(null));
        data.setUpcomingWorkshops(workshopRepo.findByUpcomingTrue());
        data.setPastWorkshops(workshopRepo.findByUpcomingFalse());
        data.setMessages(messageRepo.findAll());
        data.setNews(newsRepo.findAll());
        return data;
    }

    public static class DashboardData {
        private Teacher teacher;
        private List<Workshop> upcomingWorkshops;
        private List<Workshop> pastWorkshops;
        private List<Message> messages;
        private List<News> news;

        public DashboardData() {}

        public Teacher getTeacher() { return teacher; }
        public void setTeacher(Teacher teacher) { this.teacher = teacher; }
        public List<Workshop> getUpcomingWorkshops() { return upcomingWorkshops; }
        public void setUpcomingWorkshops(List<Workshop> upcomingWorkshops) { this.upcomingWorkshops = upcomingWorkshops; }
        public List<Workshop> getPastWorkshops() { return pastWorkshops; }
        public void setPastWorkshops(List<Workshop> pastWorkshops) { this.pastWorkshops = pastWorkshops; }
        public List<Message> getMessages() { return messages; }
        public void setMessages(List<Message> messages) { this.messages = messages; }
        public List<News> getNews() { return news; }
        public void setNews(List<News> news) { this.news = news; }
    }
}
