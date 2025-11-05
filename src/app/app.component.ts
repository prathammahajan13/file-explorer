import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface FileSystemItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  parentId: string | null;
  createdAt: Date;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  items: FileSystemItem[] = [];
  currentFolderId: string | null = null;
  showCreateFolderDialog = false;
  showCreateFileDialog = false;
  newFolderName = '';
  newFileName = '';
  folderHistory: (string | null)[] = [];

  ngOnInit() {
    this.logStructure();
  }

  getCurrentItems(): FileSystemItem[] {
    return this.items.filter(item => item.parentId === this.currentFolderId);
  }

  getCurrentPath(): string {
    if (this.currentFolderId === null) {
      return 'Root';
    }
    const path: string[] = [];
    let currentId: string | null = this.currentFolderId;
    
    while (currentId !== null) {
      const item = this.items.find(i => i.id === currentId);
      if (item) {
        path.unshift(item.name);
        currentId = item.parentId;
      } else {
        break;
      }
    }
    
    return path.length > 0 ? path.join(' / ') : 'Root';
  }

  openFolder(folderId: string) {
    this.currentFolderId = folderId;
    this.folderHistory.push(folderId);
    this.logStructure();
  }

  goBack() {
    if (this.folderHistory.length > 0) {
      this.folderHistory.pop();
      this.currentFolderId = this.folderHistory.length > 0 
        ? this.folderHistory[this.folderHistory.length - 1] 
        : null;
    } else {
      this.currentFolderId = null;
    }
    this.logStructure();
  }

  navigateToRoot() {
    this.currentFolderId = null;
    this.folderHistory = [];
    this.logStructure();
  }

  openCreateFolderDialog() {
    this.newFolderName = '';
    this.showCreateFolderDialog = true;
  }

  openCreateFileDialog() {
    this.newFileName = '';
    this.showCreateFileDialog = true;
  }

  closeDialogs() {
    this.showCreateFolderDialog = false;
    this.showCreateFileDialog = false;
  }

  createFolder() {
    if (this.newFolderName.trim()) {
      const newFolder: FileSystemItem = {
        id: this.generateId(),
        name: this.newFolderName.trim(),
        type: 'folder',
        parentId: this.currentFolderId,
        createdAt: new Date()
      };
      this.items.push(newFolder);
      this.newFolderName = '';
      this.closeDialogs();
      this.logStructure();
    }
  }

  createFile() {
    if (this.newFileName.trim()) {
      const newFile: FileSystemItem = {
        id: this.generateId(),
        name: this.newFileName.trim(),
        type: 'file',
        parentId: this.currentFolderId,
        createdAt: new Date()
      };
      this.items.push(newFile);
      this.newFileName = '';
      this.closeDialogs();
      this.logStructure();
    }
  }

  generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  logStructure() {
    console.log('File System Structure:');
    console.log('Total Items:', this.items.length);
    console.log('Current Folder:', this.getCurrentPath());
    console.log('Items:', this.items);
    
    const buildTree = (parentId: string | null, level: number = 0): void => {
      const children = this.items.filter(item => item.parentId === parentId);
      children.forEach(item => {
        const indent = '  '.repeat(level);
        const icon = item.type === 'folder' ? '📁' : '📄';
        console.log(`${indent}${icon} ${item.name}`);
        if (item.type === 'folder') {
          buildTree(item.id, level + 1);
        }
      });
    };
    
    console.log('Tree:');
    buildTree(null);
  }
}

