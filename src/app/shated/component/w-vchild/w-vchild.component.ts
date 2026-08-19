import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istudent } from "../../model/student";
import { MatSnackBar } from "@angular/material/snack-bar";

@Component({
    selector: 'app-w-vchild',
    templateUrl: './w-vchild.component.html',
    styleUrls: ['./w-vchild.component.scss']
})
export class WVchildComponent implements OnInit {

    isInEditMode: boolean = false
    editStudent!: Istudent;

    studentArr: Istudent[] = [
        {
            stdId: 101,
            firstName: "Ishita",
            lastName: "Kulkarni",
            email: "ishita.kulkarni@example.com",
            contact: "9876543215"
        },
        {
            stdId: 102,
            firstName: "Aditya",
            lastName: "Verma",
            email: "aditya.verma@example.com",
            contact: "9876543216"
        },
        {
            stdId: 103,
            firstName: "Sneha",
            lastName: "Reddy",
            email: "sneha.reddy@example.com",
            contact: "9876543217"
        },
        {
            stdId: 104,
            firstName: "Rohan",
            lastName: "Deshmukh",
            email: "rohan.deshmukh@example.com",
            contact: "9876543218"
        },
        {
            stdId: 105,
            firstName: "Meera",
            lastName: "Nair",
            email: "meera.nair@example.com",
            contact: "9876543219"
        },
    ];

    constructor(private _snackbar: MatSnackBar) { }

    @ViewChild("firstName") firstName!: ElementRef;
    @ViewChild("lastName") lastName!: ElementRef;
    @ViewChild("email") email!: ElementRef;
    @ViewChild("contact") contact!: ElementRef;
    ngOnInit(): void {
    }


    clearForm() {
        this.firstName.nativeElement.value = "";
        this.lastName.nativeElement.value = "";
        this.email.nativeElement.value = "";
        this.contact.nativeElement.value = "";
    }

    onStudentAdd() {
        let studentObj: Istudent = {
            stdId: Date.now(),
            firstName: this.firstName.nativeElement.value,
            lastName: this.lastName.nativeElement.value,
            email: this.email.nativeElement.value,
            contact: this.contact.nativeElement.value
        }
        this.studentArr.unshift(studentObj);
        this.clearForm()
        this._snackbar.open("Student added successfully...", 'close', {
            duration: 3000
        })
        this.isInEditMode = false
    }

    onEdit(student: Istudent) {
        this.editStudent = student;
        this.isInEditMode = true;

        this.firstName.nativeElement.value = student.firstName;
        this.lastName.nativeElement.value = student.lastName;
        this.email.nativeElement.value = student.email;
        this.contact.nativeElement.value = student.contact;
    }

    onRemove(id: number) {
        let getConfirm = confirm('Are u sure you want to delete!');
        if (getConfirm) {
            let getIndex = this.studentArr.findIndex(t => t.stdId === id);
            this.studentArr.splice(getIndex, 1)
        }
    }

    onStudentUpdate() {
        let updateId = this.editStudent.stdId;
        let getIndex = this.studentArr.findIndex(t => t.stdId === updateId);

        let updateObj: Istudent = {
            firstName: this.firstName.nativeElement.value,
            lastName: this.lastName.nativeElement.value,
            email: this.email.nativeElement.value,
            contact: this.contact.nativeElement.value,
            stdId: updateId
        }
        this.studentArr[getIndex] = updateObj;
        this.clearForm()
        this._snackbar.open("Student is updated successfully.....", 'close', {
            duration: 3000
        })
        this.isInEditMode = false
    }
}