import axios, { type AxiosResponse } from 'axios';
import type { Note, NoteTag } from '../types/note';

const BASE_URL = 'https://notehub-public.goit.study/api';
const token = import.meta.env.VITE_NOTEHUB_TOKEN as string;

const noteHubApi = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export interface FetchNotesParams {
  page: number;
  perPage: number;
  search?: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
  page: number;
  perPage: number;
  totalItems: number;
}

export interface CreateNoteParams {
  title: string;
  content: string;
  tag: NoteTag;
}

export interface DeleteNoteResponse {
  id: string;
  message?: string;
}

export const fetchNotes = async ({
  page,
  perPage,
  search,
}: FetchNotesParams): Promise<FetchNotesResponse> => {
  const params: FetchNotesParams = { page, perPage };

  if (search?.trim()) {
    params.search = search.trim();
  }

  const response: AxiosResponse<FetchNotesResponse> =
    await noteHubApi.get<FetchNotesResponse>('/notes', {
      params,
    });

  return response.data;
};

export const createNote = async (
  newNote: CreateNoteParams
): Promise<Note> => {
  const response: AxiosResponse<Note> = await noteHubApi.post<Note>(
    '/notes',
    newNote
  );

  return response.data;
};

export const deleteNote = async (id: string): Promise<DeleteNoteResponse> => {
  const response: AxiosResponse<DeleteNoteResponse> =
    await noteHubApi.delete<DeleteNoteResponse>(`/notes/${id}`);

  return response.data;
};