/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MoodEntry {
  id: string;
  date: string; // ISO String
  moodLevel: number; // 1 to 5
  note: string;
  emoji: string;
}

export interface Quote {
  quote: string;
  author: string;
}

export interface FlutterCodeFile {
  id: string;
  name: string;
  path: string;
  language: string;
  content: string;
}

export interface FileTreeNode {
  name: string;
  type: 'folder' | 'file';
  id?: string; // Reference to FlutterCodeFile id if file
  children?: FileTreeNode[];
}
