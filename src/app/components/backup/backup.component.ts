import { Component } from '@angular/core';
import { BackupService } from '../../services/backup-service.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-backup',
  standalone: true, 
  imports: [CommonModule, FormsModule],
  templateUrl: './backup.component.html',
})
export class BackupComponent {
  mensagem: string = '';
  carregando: boolean = false;
  nomeArquivoRestore: string = "";

  constructor(private backupService: BackupService) {}

  onBackup() {
    this.carregando = true;
    this.backupService.executarBackup().subscribe({
      next: (res) => {
        this.mensagem = res;
        this.carregando = false;
        alert('Backup realizado com sucesso!');
      },
      error: (err) => {
        console.error(err);
        this.mensagem = 'Erro ao realizar backup.';
        this.carregando = false;
      }
    });
  }
  onRestore() {
    if (!this.nomeArquivoRestore) {
      alert('Por favor, digite o nome do arquivo de backup!');
      return;
    }

    if (confirm(`Tem certeza que deseja restaurar o backup "${this.nomeArquivoRestore}"? Isso substituirá os dados atuais!`)) {
      this.carregando = true;
      this.mensagem = 'Restaurando banco de dados...';

      this.backupService.restaurarBackup(this.nomeArquivoRestore).subscribe({
        next: (res) => {
          this.mensagem = res;
          this.carregando = false;
          alert('Restauração concluída!');
        },
        error: (err) => {
          console.error(err);
          this.mensagem = 'Erro no restore: ' + err.error;
          this.carregando = false;
        }
      });
    }
  }
}