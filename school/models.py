from django.db import models
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    ROLES = [('admin', 'Admin'), ('teacher', 'Teacher'), ('parent', 'Parent')]
    role = models.CharField(max_length=20, choices=ROLES, default='admin')

    groups = models.ManyToManyField(
        'auth.Group',
        related_name='school_users',
        blank=True
    )
    user_permissions = models.ManyToManyField(
        'auth.Permission',
        related_name='school_users',
        blank=True
    )


class Grade(models.Model):
    name = models.CharField(max_length=50)
    section = models.CharField(max_length=10, blank=True)

    def __str__(self):
        return f"{self.name} {self.section}"


class Parent(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='parent_profile')
    phone = models.CharField(max_length=20)
    address = models.TextField(blank=True)

    def __str__(self):
        return self.user.get_full_name()


class Student(models.Model):
    student_id = models.CharField(max_length=20, unique=True)
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    date_of_birth = models.DateField()
    gender = models.CharField(max_length=10, choices=[('M', 'Male'), ('F', 'Female')])
    grade = models.ForeignKey(Grade, on_delete=models.SET_NULL, null=True)
    parent = models.ForeignKey(Parent, on_delete=models.SET_NULL, null=True, blank=True)
    enrollment_date = models.DateField(auto_now_add=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"


class Teacher(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='teacher_profile')
    employee_id = models.CharField(max_length=20, unique=True)
    subject_name = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    hire_date = models.DateField()

    def __str__(self):
        return self.user.get_full_name()


class Subject(models.Model):
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=10, unique=True)
    teacher = models.ForeignKey(Teacher, on_delete=models.SET_NULL, null=True, related_name='subjects')
    grade = models.ForeignKey(Grade, on_delete=models.CASCADE)

    def __str__(self):
        return f"{self.name} ({self.code})"


class Attendance(models.Model):
    STATUS = [('present', 'Present'), ('absent', 'Absent'), ('late', 'Late')]
    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    date = models.DateField()
    status = models.CharField(max_length=10, choices=STATUS, default='present')

    class Meta:
        unique_together = ('student', 'subject', 'date')


class ExamResult(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    exam_name = models.CharField(max_length=100)
    score = models.DecimalField(max_digits=5, decimal_places=2)
    max_score = models.DecimalField(max_digits=5, decimal_places=2, default=100)
    date = models.DateField()

    def percentage(self):
        return (self.score / self.max_score) * 100


class FeePayment(models.Model):
    STATUS = [('paid', 'Paid'), ('pending', 'Pending'), ('overdue', 'Overdue')]
    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    amount_paid = models.DecimalField(max_digits=10, decimal_places=2)
    payment_date = models.DateField(auto_now_add=True)
    status = models.CharField(max_length=10, choices=STATUS, default='pending')
    receipt_number = models.CharField(max_length=50, unique=True)