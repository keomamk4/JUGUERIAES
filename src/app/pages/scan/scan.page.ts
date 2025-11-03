import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { BrowserMultiFormatReader } from '@zxing/browser';

@Component({
  selector: 'app-scan',
  templateUrl: './scan.page.html',
  styleUrls: ['./scan.page.scss']
})
export class ScanPage implements OnInit, OnDestroy {
  private codeReader = new BrowserMultiFormatReader();

  constructor(private router: Router) {}

  async ngOnInit() {
    const video = document.getElementById('video') as HTMLVideoElement;
    const devices = await this.codeReader.listVideoInputDevices();
    if (devices.length > 0) {
      await this.codeReader.decodeFromVideoDevice(devices[0].deviceId, video, (result, err) => {
        if (result) {
          this.router.navigate(['/login']);
        }
      });
    }
  }

  ngOnDestroy() {
    this.codeReader.reset();
  }
}
