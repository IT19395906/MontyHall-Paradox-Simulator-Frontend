import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { SimulatorService } from '../simulator.service';
import { SubmitDto } from '../dto.model';

@Component({
  selector: 'app-simulator',
  standalone: false,
  templateUrl: './simulator.component.html',
  styleUrl: './simulator.component.scss'
})
export class SimulatorComponent {
  simulatorForm!: FormGroup;
  simulatorResults: any;

  constructor(private fb: FormBuilder,
    private toastr: ToastrService,
    private simService: SimulatorService,

  ) { }

  ngOnInit(): void {
    this.initSimulatorForm();
  }

  initSimulatorForm(): void {
    this.simulatorForm = this.fb.group({
      simulation: ['', [Validators.required,Validators.pattern(/^\d+$/)]],
      switchDoor: [false,]
    })
  }

  allowIntegers(event: KeyboardEvent): void {
    const key = event.key;
    if (!/^\d$/.test(key)) {
      event.preventDefault();
    }
  }

  onSubmit(): void {
    if (this.simulatorForm.invalid) {
      this.toastr.error('Invalid Form', 'Error');
      return;
    }

    if (this.simulatorForm.controls['simulation'].value <= 0) {
      this.toastr.error('No of simulations must be greater than zero', 'Error');
      return;
    }

    Swal.fire({
      title: "Are you sure to run simulator ?",
      text: `You are running ${this.simulatorForm.controls['simulation'].value} 
      no of simulations ${this.simulatorForm.controls['switchDoor'].value ? 'with' : 'without'} switching doors `,
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Confirm',
      cancelButtonText: 'No',

    }).then(result => {
      if (result.isConfirmed) {

        const payload: SubmitDto = {
          NoOfSimulations: Number(this.simulatorForm.get('simulation')?.value),
          DoorSwitch: this.simulatorForm.get('switchDoor')?.value,
        };

        this.simService.runSimulator(payload).subscribe({
          next: (response) => {
            if (response) {
              this.simulatorResults = response;
              Swal.fire({
                title: "Monty Hall Simulator Result",
                html: `<p>Wins: ${this.simulatorResults?.noOfWins}</p>
                       <p>Losses: ${this.simulatorResults?.noOfLosses}</p>
                       <p>Win Rate: ${this.simulatorResults?.winRate}%</p>`,
                icon: 'info',
                confirmButtonText: 'OK',
                allowOutsideClick: false
              }).then(result => {
                if (result.isConfirmed) {
                  this.initSimulatorForm();
                }
              });
            }
          },
          error: (error) => {
            this.toastr.error('Simulator Run Failed', 'Error');
          }
        })
      }

    })

  }
}
