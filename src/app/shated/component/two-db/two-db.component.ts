import { Component, OnInit } from '@angular/core';
import { Istudent } from "../../model/student";
import { MatSnackBar } from '@angular/material/snack-bar';
import { studentArr } from "../../const/student";

@Component({
  selector: 'app-two-db',
  templateUrl: './two-db.component.html',
  styleUrls: ['./two-db.component.scss']
})
export class TwoDbComponent implements OnInit {

  isInEditMode: boolean = false
  editStudent!: Istudent;
  studentArr: Istudent[] = studentArr;

  constructor(private _snackbar: MatSnackBar) { }
  fName!: string;
  lName!: string;
  email!: string;
  contact!: string;

  ngOnInit(): void {
  }

  clearForm() {
    this.fName = ""
    this.lName = ""
    this.email = ""
    this.contact = ""
  }

  onStudentAdd() {
    let studentObj: Istudent = {
      stdId: Date.now(),
      firstName: this.fName,
      lastName: this.lName,
      email: this.email,
      contact: this.contact 
    }
    this.studentArr.unshift(studentObj);
    this.clearForm()
    this._snackbar.open("Student added Successfully.....", 'close', {
      duration: 5000
    })
    this.isInEditMode = false
  }

  onRemove(id: number) {
    let getConfirm = confirm('Are you sure you want to delete!');
    if (getConfirm) {
      let getIndex = this.studentArr.findIndex(t => t.stdId === id)
      this.studentArr.splice(getIndex, 1)
    }
  }

  onEdit(student:Istudent) {
    this.editStudent = student;
    this.isInEditMode = true;

    this.fName = student.firstName;
    this.lName = student.lastName;
    this.email = student.email;
    this.contact = student.contact;
  }

  onStudentUpdate() {
    let updateId = this.editStudent.stdId;
    let getIndex = this.studentArr.findIndex(t => t.stdId === updateId);
    let updateObj:Istudent = {
      firstName:this.fName,
      lastName:this.lName,
      email:this.email,
      contact:this.contact,
      stdId:updateId
    }
    this.studentArr[getIndex] = updateObj;
    this.clearForm() 
    this._snackbar.open("Student is updated successfully........",'close',{
      duration:5000
    })
    this.isInEditMode = false
  }

} 